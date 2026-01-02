import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reviewsApi } from '@/lib/api';

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export function useReviews() {
  return useQuery<Review[]>({
    queryKey: ['reviews'],
    queryFn: async () => {
      const response = await reviewsApi.getAll();
      return response.data;
    },
  });
}

export function useProductReviews(productId: string) {
  return useQuery<Review[]>({
    queryKey: ['reviews', 'product', productId],
    queryFn: async () => {
      const response = await reviewsApi.getByProduct(productId);
      return response.data;
    },
    enabled: !!productId,
  });
}

export function useCreateReview() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: Omit<Review, 'id'>) => reviewsApi.create(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
      queryClient.invalidateQueries({ queryKey: ['reviews', 'product', variables.productId] });
    },
  });
}
