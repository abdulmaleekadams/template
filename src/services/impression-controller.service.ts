import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { ImpressionCreateRequest, ImpressionUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST5Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ImpressionCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/impression/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['impression-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST5Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ImpressionCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/impression/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['impression-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE5Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/impression/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['impression-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT5Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ImpressionUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/impression/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['impression-controller'] });
    },
  });
}
