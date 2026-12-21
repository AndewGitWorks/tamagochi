import { baseURL } from '@/shared/api';

import type { Product, ProductDTO, ProductImageDTO } from './products.types';

export const mapProductDto = (dto: ProductDTO): Product => {
  return {
    id: dto.id,
    title: dto.title,
    price: Number(dto.price),
    seriesTitle: dto.seria_title,
    bio: dto.bio,
    description: dto.description,
    imageUrl: null,
    specifications: {
      color: dto.specifications?.color ?? null,
      recommendedAge: dto.specifications?.recommended_age ?? null,
      includedComponents: dto.specifications?.included_components ?? null,
    },
  };
};

export const mapProductImageDto = (dto: ProductImageDTO) => {
  if (!dto?.url) return null;
  return new URL(dto.url, baseURL).toString();
};
