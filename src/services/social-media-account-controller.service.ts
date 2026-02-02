import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { SocialMediaAccountCreateRequest, SocialMediaAccountUpdateRequest } from '@/types/requests';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST16Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SocialMediaAccountCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/social-media-account/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-media-account-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST16Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SocialMediaAccountCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/social-media-account/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-media-account-controller'] });
    },
  });
}

/** createCts */
export function useCreateCtsUsingPOST4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SocialMediaAccountCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/social-media-account/cts-create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-media-account-controller'] });
    },
  });
}

/** bulkCreateCts */
export function useBulkCreateCtsUsingPOST4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SocialMediaAccountCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/social-media-account/cts-create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-media-account-controller'] });
    },
  });
}

/** deleteCts */
export function useDeleteCtsUsingDELETE4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/social-media-account/cts-delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-media-account-controller'] });
    },
  });
}

/** updateCts */
export function useUpdateCtsUsingPUT4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SocialMediaAccountUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/social-media-account/cts-update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-media-account-controller'] });
    },
  });
}

/** verifyAccountCts */
export function useVerifyAccountCtsUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { accountId: string; verified: boolean }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/social-media-account/cts-update/${params.accountId}/verify`, { params: { verified: params.verified } });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-media-account-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE16Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/social-media-account/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-media-account-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT16Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SocialMediaAccountUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/social-media-account/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-media-account-controller'] });
    },
  });
}

/** verifyAccount */
export function useVerifyAccountUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { accountId: string; verified: boolean }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/social-media-account/update/${params.accountId}/verify`, { params: { verified: params.verified } });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['social-media-account-controller'] });
    },
  });
}
