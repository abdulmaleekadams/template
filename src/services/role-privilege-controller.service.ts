import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { RolePrivilegeCreateRequest, RolePrivilegeUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST15Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RolePrivilegeCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/role-privilege/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['role-privilege-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST15Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RolePrivilegeCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/role-privilege/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['role-privilege-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE15Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/role-privilege/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['role-privilege-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT15Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RolePrivilegeUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/role-privilege/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['role-privilege-controller'] });
    },
  });
}
