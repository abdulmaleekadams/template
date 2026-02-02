import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { IndustryCreateRequest, IndustryUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST6Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: IndustryCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/industry/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['industry-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST6Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: IndustryCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/industry/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['industry-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE6Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/industry/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['industry-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT6Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: IndustryUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/industry/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['industry-controller'] });
    },
  });
}
