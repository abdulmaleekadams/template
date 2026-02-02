import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { CartAddRequest, CartItemUpdateRequest } from '@/types/requests';
import type { BaseResponse, CartReadSingleResponse } from '@/types/responses';

/** addToCart */
export function useAddToCartUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CartAddRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/cart/add`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart-controller'] });
    },
  });
}

/** clearCart */
export function useClearCartUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post<BaseResponse>(`/dev/private/cart/clear`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart-controller'] });
    },
  });
}

/** getCart */
export function useGetCartUsingGET() {
  return useQuery({
    queryKey: ['cart-controller', 'getCartUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<CartReadSingleResponse>(`/dev/private/cart/read`);
      return data;
    },
  });
}

/** removeFromCart */
export function useRemoveFromCartUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/cart/remove`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart-controller'] });
    },
  });
}

/** updateCartItem */
export function useUpdateCartItemUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CartItemUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/cart/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart-controller'] });
    },
  });
}
