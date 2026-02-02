import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { OrderItemCreateRequest, OrderItemUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST11Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: OrderItemCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/order-item/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-item-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST11Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: OrderItemCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/order-item/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-item-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE11Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/order-item/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-item-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT11Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: OrderItemUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/order-item/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order-item-controller'] });
    },
  });
}
