import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { BusinessUserDeleteRequest, BusinessUserUpdateRequest } from '@/types/requests';
import type { BaseResponse, BusinessUserJoinUserReadListResponse, BusinessUserReadListResponse, BusinessUserReadSingleResponse } from '@/types/responses';

/** delete */
export function useDeleteUsingPOST3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessUserDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/business-user/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-user-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET2(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['business-user-controller', 'readUsingGET2', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessUserReadListResponse>(`/private/business-user/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readBusinessUserJoinUserByBusinessId */
export function useReadBusinessUserJoinUserByBusinessIdUsingGET(params: { businessUserBusinessId: string }) {
  return useQuery({
    queryKey: ['business-user-controller', 'readBusinessUserJoinUserByBusinessIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessUserJoinUserReadListResponse>(`/private/business-user/read/business-user-join-user-by-business-id/${params.businessUserBusinessId}`);
      return data;
    },
  });
}

/** readByBusinessUserBusinessId */
export function useReadByBusinessUserBusinessIdUsingGET(params: { businessUserBusinessId: string }) {
  return useQuery({
    queryKey: ['business-user-controller', 'readByBusinessUserBusinessIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessUserReadListResponse>(`/private/business-user/read/by-business-user-business-id/${params.businessUserBusinessId}`);
      return data;
    },
  });
}

/** readByBusinessUserCreatedAt */
export function useReadByBusinessUserCreatedAtUsingGET(params: { businessUserCreatedAt: string }) {
  return useQuery({
    queryKey: ['business-user-controller', 'readByBusinessUserCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessUserReadListResponse>(`/private/business-user/read/by-business-user-created-at/${params.businessUserCreatedAt}`);
      return data;
    },
  });
}

/** readByBusinessUserId */
export function useReadByBusinessUserIdUsingGET1(params: { businessUserId: number }) {
  return useQuery({
    queryKey: ['business-user-controller', 'readByBusinessUserIdUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessUserReadSingleResponse>(`/private/business-user/read/by-business-user-id/${params.businessUserId}`);
      return data;
    },
  });
}

/** readByBusinessUserRoleId */
export function useReadByBusinessUserRoleIdUsingGET(params: { businessUserRoleId: number }) {
  return useQuery({
    queryKey: ['business-user-controller', 'readByBusinessUserRoleIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessUserReadListResponse>(`/private/business-user/read/by-business-user-role-id/${params.businessUserRoleId}`);
      return data;
    },
  });
}

/** readByBusinessUserStatus */
export function useReadByBusinessUserStatusUsingGET(params: { businessUserStatus: string }) {
  return useQuery({
    queryKey: ['business-user-controller', 'readByBusinessUserStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessUserReadListResponse>(`/private/business-user/read/by-business-user-status/${params.businessUserStatus}`);
      return data;
    },
  });
}

/** readByBusinessUserUpdatedAt */
export function useReadByBusinessUserUpdatedAtUsingGET(params: { businessUserUpdatedAt: string }) {
  return useQuery({
    queryKey: ['business-user-controller', 'readByBusinessUserUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessUserReadListResponse>(`/private/business-user/read/by-business-user-updated-at/${params.businessUserUpdatedAt}`);
      return data;
    },
  });
}

/** readByBusinessUserUserId */
export function useReadByBusinessUserUserIdUsingGET(params: { businessUserUserId: string }) {
  return useQuery({
    queryKey: ['business-user-controller', 'readByBusinessUserUserIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessUserReadListResponse>(`/private/business-user/read/by-business-user-user-id/${params.businessUserUserId}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessUserUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/business-user/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-user-controller'] });
    },
  });
}
