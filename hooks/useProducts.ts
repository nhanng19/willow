import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Product } from '@/types';
import { CATEGORY_MAPPING } from '@/constants';

export const QUERY_KEYS = {
  products: ['products'],
  product: (id: string) => ['product', id],
  categories: ['categories'],
} as const;


const CACHE_TIME = {
  staleTime: 10 * 60 * 1000,
  gcTime: 30 * 60 * 1000,
}

export const useProducts = () => {
  return useQuery({
    queryKey: QUERY_KEYS.products,
    queryFn: async (): Promise<Product[]> => {
      const response = await fetch('/api/products');
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      return response.json();
    },
    ...CACHE_TIME
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: QUERY_KEYS.product(id),
    queryFn: async (): Promise<Product> => {
      const response = await fetch(`/api/products/${id}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Product not found');
        }
        throw new Error('Failed to fetch product');
      }
      return response.json();
    },
    ...CACHE_TIME,
    enabled: !!id,
  });
};

export const useCategoryProducts = (category: string) => {
  return useQuery({
    queryKey: ['categoryProducts', category],
    queryFn: async (): Promise<Product[]> => {
      const dbCategory = CATEGORY_MAPPING[category as keyof typeof CATEGORY_MAPPING] || category;
      const response = await fetch(`/api/categories/${encodeURIComponent(dbCategory)}`);
      if (!response.ok) {
        throw new Error('Failed to fetch category products');
      }
      return response.json();
    },
    ...CACHE_TIME,
    enabled: !!category,
  });
};
