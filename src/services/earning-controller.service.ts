import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { EarningCreateRequest, EarningUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: EarningCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/earning/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['earning-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: EarningCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/earning/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['earning-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/earning/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['earning-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: EarningUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/earning/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['earning-controller'] });
    },
  });
}
