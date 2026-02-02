import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { RoleCreateRequest, RoleUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST14Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RoleCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/role/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['role-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST14Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RoleCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/role/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['role-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE14Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/role/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['role-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT14Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RoleUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/role/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['role-controller'] });
    },
  });
}
