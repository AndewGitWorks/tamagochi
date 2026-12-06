const ACCESS_TOKEN_KEY = 'accessToken';

const clearAccessToken = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
};

const setAccessToken = (accessToken: string) => {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
};

const getAccessToken = () => {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
};

export const tokenStorage = {
  setAccessToken,
  getAccessToken,
  clearAccessToken,
};
