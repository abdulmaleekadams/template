import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { StoreCreateRequest, StoreUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST17Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: StoreCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/store/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['store-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST17Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: StoreCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/store/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['store-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE17Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/store/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['store-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT17Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: StoreUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/store/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['store-controller'] });
    },
  });
}
