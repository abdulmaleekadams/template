import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { UserInviteCreateRequest, UserInviteDeleteRequest, UserInviteResponseRequest, UserInviteUpdateRequest } from '@/types/requests';
import type { BaseCreateResponse, BaseResponse, UserInviteReadListResponse, UserInviteReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST12Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserInviteCreateRequest }) => {
      const { data } = await api.post<BaseCreateResponse>(`/private/user-invite/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-invite-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST11Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserInviteCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/user-invite/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-invite-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST18Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserInviteDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/user-invite/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-invite-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET20(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['user-invite-controller', 'readUsingGET20', params],
    queryFn: async () => {
      const { data } = await api.get<UserInviteReadListResponse>(`/private/user-invite/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByUserInviteBusinessId */
export function useReadByUserInviteBusinessIdUsingGET(params: { userInviteBusinessId: string }) {
  return useQuery({
    queryKey: ['user-invite-controller', 'readByUserInviteBusinessIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserInviteReadListResponse>(`/private/user-invite/read/by-user-invite-business-id/${params.userInviteBusinessId}`);
      return data;
    },
  });
}

/** readByUserInviteCreatedAt */
export function useReadByUserInviteCreatedAtUsingGET(params: { userInviteCreatedAt: string }) {
  return useQuery({
    queryKey: ['user-invite-controller', 'readByUserInviteCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserInviteReadListResponse>(`/private/user-invite/read/by-user-invite-created-at/${params.userInviteCreatedAt}`);
      return data;
    },
  });
}

/** readByUserInviteId */
export function useReadByUserInviteIdUsingGET(params: { userInviteId: number }) {
  return useQuery({
    queryKey: ['user-invite-controller', 'readByUserInviteIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserInviteReadSingleResponse>(`/private/user-invite/read/by-user-invite-id/${params.userInviteId}`);
      return data;
    },
  });
}

/** readByUserInviteStatus */
export function useReadByUserInviteStatusUsingGET(params: { userInviteStatus: string }) {
  return useQuery({
    queryKey: ['user-invite-controller', 'readByUserInviteStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserInviteReadListResponse>(`/private/user-invite/read/by-user-invite-status/${params.userInviteStatus}`);
      return data;
    },
  });
}

/** readByUserInviteUniqueRef */
export function useReadByUserInviteUniqueRefUsingGET(params: { userInviteUniqueRef: string }) {
  return useQuery({
    queryKey: ['user-invite-controller', 'readByUserInviteUniqueRefUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserInviteReadSingleResponse>(`/private/user-invite/read/by-user-invite-unique-ref/${params.userInviteUniqueRef}`);
      return data;
    },
  });
}

/** readByUserInviteUpdatedAt */
export function useReadByUserInviteUpdatedAtUsingGET(params: { userInviteUpdatedAt: string }) {
  return useQuery({
    queryKey: ['user-invite-controller', 'readByUserInviteUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserInviteReadListResponse>(`/private/user-invite/read/by-user-invite-updated-at/${params.userInviteUpdatedAt}`);
      return data;
    },
  });
}

/** readByUserInviteUserId */
export function useReadByUserInviteUserIdUsingGET(params: { userInviteUserEmail: string }) {
  return useQuery({
    queryKey: ['user-invite-controller', 'readByUserInviteUserIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserInviteReadListResponse>(`/private/user-invite/read/by-user-invite-user-id/${params.userInviteUserEmail}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST15Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserInviteUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/user-invite/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-invite-controller'] });
    },
  });
}

/** accept */
export function useAcceptUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserInviteResponseRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/user-invite/update/accept`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-invite-controller'] });
    },
  });
}

/** reject */
export function useRejectUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserInviteResponseRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/user-invite/update/reject`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-invite-controller'] });
    },
  });
}
