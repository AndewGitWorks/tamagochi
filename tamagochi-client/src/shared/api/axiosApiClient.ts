import axios, { type AxiosRequestConfig } from 'axios';

import { tokenStorage } from '../utils/tokenStorage';

const AUTH_ENDPOINTS = ['/login', '/register', '/refresh', '/logout'];

type AccessTokenResponse = {
  access_token: string;
};

let onUnauthorizedHandler: (() => void) | null = null;

export const setUnauthorizedHandler = (handler: () => void) => {
  onUnauthorizedHandler = handler;
};

export const createAxiosApiClient = (baseURL: string) => {
  const client = axios.create({ baseURL, withCredentials: true });

  let isRefreshing = false;
  let failedQueue: Array<{ resolve: (token: string) => void; reject: (error: unknown) => void }> =
    [];

  const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach((promise) => {
      if (error) {
        promise.reject(error);
      } else if (token) {
        promise.resolve(token);
      }
    });

    failedQueue = [];
  };

  client.interceptors.request.use(
    (config) => {
      const isAuthRoute = AUTH_ENDPOINTS.some((route) => config.url?.includes(route));

      if (isAuthRoute) {
        return config;
      }

      const token = tokenStorage.getAccessToken();

      if (token) {
        config.headers.set('Authorization', `Bearer ${token}`);
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );

  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      const isAuthRoute = AUTH_ENDPOINTS.some((route) => originalRequest.url?.includes(route));

      if (error.response?.status === 401 && !originalRequest._retry && !isAuthRoute) {
        originalRequest._retry = true;
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return client(originalRequest);
            })
            .catch((err) => Promise.reject(err));
        }

        isRefreshing = true;

        try {
          const response = await client.post<AccessTokenResponse>('/refresh');

          const tokens = response.data;

          tokenStorage.setAccessToken(tokens.access_token);

          originalRequest.headers.set('Authorization', `Bearer ${tokens.access_token}`);
          processQueue(null, tokens.access_token);
          return client(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError, null);

          tokenStorage.clearAccessToken();

          if (onUnauthorizedHandler) {
            onUnauthorizedHandler();
          }

          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    },
  );

  return {
    get: async <T>(url: string, config?: AxiosRequestConfig) => {
      const response = await client.get<T>(url, config);

      return response.data;
    },
    post: async <T>(url: string, data?: unknown, config?: AxiosRequestConfig) => {
      const response = await client.post<T>(url, data, config);
      return response.data;
    },
    put: async <T>(url: string, data?: unknown, config?: AxiosRequestConfig) => {
      const response = await client.put<T>(url, data, config);
      return response.data;
    },
    delete: async <T>(url: string) => {
      const response = await client.delete<T>(url);
      return response.data;
    },
  };
};
