import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { PrivilegeCreateRequest, PrivilegeUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST12Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: PrivilegeCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/privilege/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['privilege-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST12Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: PrivilegeCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/privilege/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['privilege-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE12Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/privilege/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['privilege-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT12Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: PrivilegeUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/privilege/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['privilege-controller'] });
    },
  });
}
