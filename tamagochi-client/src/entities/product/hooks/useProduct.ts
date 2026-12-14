import axios from 'axios';
import { useEffect, useState } from 'react';

import type { ProductDTO } from '../services/products.types';

import { getProductRequest } from '../services/productsService';

type ProductStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export const useProduct = (productId: number) => {
  const [product, setProduct] = useState<ProductDTO | null>(null);
  const [status, setStatus] = useState<ProductStatus>('idle');

  const isValidId = Number.isInteger(productId) && productId > 0;

  useEffect(() => {
    if (!isValidId) return;

    const controller = new AbortController();

    const loadProduct = async () => {
      try {
        setStatus('loading');

        const productInfo = await getProductRequest(productId, { signal: controller.signal });

        setProduct(productInfo);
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
