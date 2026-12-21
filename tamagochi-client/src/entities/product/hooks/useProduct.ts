import axios from 'axios';
import { useEffect, useState } from 'react';

import type { Product } from '../services/products.types';

import { getProductImageRequest, getProductRequest } from '../services/productsService';

type ProductStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export const useProduct = (productId: number) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<ProductStatus>('idle');

  const isValidId = Number.isInteger(productId) && productId > 0;

  useEffect(() => {
    if (!isValidId) return;

    const controller = new AbortController();

    const loadProduct = async () => {
      try {
        setStatus('loading');

        const [productInfo, productImage] = await Promise.allSettled([
          getProductRequest(productId, { signal: controller.signal }),
          getProductImageRequest(productId, { signal: controller.signal }),
        ]);

        if (controller.signal.aborted) return;

        if (productInfo.status === 'rejected') {
          throw productInfo.reason;
        }

        const imageUrl =
          productImage.status === 'fulfilled' ? (productImage.value[0] ?? null) : null;

        setProduct({ ...productInfo.value, imageUrl });
        setStatus('succeeded');
      } catch (err: unknown) {
        if (axios.isCancel(err)) return;

        console.error(err);
        setStatus('failed');
      }
    };

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, isValidId]);

  return { product: isValidId ? product : null, status: isValidId ? status : 'failed' };
};
