import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { CheckoutRequest, OrderCreateRequest, OrderUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** checkout */
export function useCheckoutUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CheckoutRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/order/checkout`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-controller'] });
    },
  });
}

/** create */
export function useCreateUsingPOST10Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: OrderCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/order/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST10Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: OrderCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/order/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE10Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/order/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT10Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: OrderUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/order/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-controller'] });
    },
  });
}
