import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { UserOtpCreateRequest, UserOtpUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST18Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserOtpCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/user-otp/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-otp-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST18Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserOtpCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/user-otp/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-otp-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE19Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/user-otp/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-otp-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT19Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserOtpUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/user-otp/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-otp-controller'] });
    },
  });
}
