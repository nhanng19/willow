import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Product } from '@/types';

export const QUERY_KEYS = {
  products: ['products'],
  product: (id: string) => ['product', id],
  categories: ['categories'],
} as const;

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
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes in cache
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
    staleTime: 15 * 60 * 1000, // 15 minutes 
    gcTime: 60 * 60 * 1000, // 1 hour in cache
    enabled: !!id, // Only run query if id exists
  });
};

export const usePrefetchProducts = () => {
  const queryClient = useQueryClient();
  
  return () => {
    queryClient.prefetchQuery({
      queryKey: QUERY_KEYS.products,
      queryFn: async (): Promise<Product[]> => {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      },
      staleTime: 10 * 60 * 1000,
    });
  };
};

export const useInvalidateQueries = () => {
  const queryClient = useQueryClient();
  
  return {
    invalidateProducts: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.products }),
    invalidateProduct: (id: string) => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.product(id) }),
    invalidateAll: () => queryClient.invalidateQueries(),
  };
};
