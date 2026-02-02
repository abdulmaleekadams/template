import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { LoginHistoryCreateRequest, LoginHistoryDeleteRequest, LoginHistoryUpdateRequest } from '@/types/requests';
import type { BaseResponse, LoginHistoryReadListResponse, LoginHistoryReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST7Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LoginHistoryCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/login-history/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['login-history-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST6Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LoginHistoryCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/login-history/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['login-history-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST10Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LoginHistoryDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/login-history/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['login-history-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET12(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['login-history-controller', 'readUsingGET12', params],
    queryFn: async () => {
      const { data } = await api.get<LoginHistoryReadListResponse>(`/private/login-history/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByLoginHistoryCreatedAt */
export function useReadByLoginHistoryCreatedAtUsingGET(params: { loginHistoryCreatedAt: string }) {
  return useQuery({
    queryKey: ['login-history-controller', 'readByLoginHistoryCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<LoginHistoryReadListResponse>(`/private/login-history/read/by-login-history-created-at/${params.loginHistoryCreatedAt}`);
      return data;
    },
  });
}

/** readByLoginHistoryDeviceId */
export function useReadByLoginHistoryDeviceIdUsingGET(params: { loginHistoryDeviceId: string }) {
  return useQuery({
    queryKey: ['login-history-controller', 'readByLoginHistoryDeviceIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<LoginHistoryReadListResponse>(`/private/login-history/read/by-login-history-device-id/${params.loginHistoryDeviceId}`);
      return data;
    },
  });
}

/** readByLoginHistoryId */
export function useReadByLoginHistoryIdUsingGET(params: { loginHistoryId: number }) {
  return useQuery({
    queryKey: ['login-history-controller', 'readByLoginHistoryIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<LoginHistoryReadSingleResponse>(`/private/login-history/read/by-login-history-id/${params.loginHistoryId}`);
      return data;
    },
  });
}

/** readByLoginHistoryIpAddress */
export function useReadByLoginHistoryIpAddressUsingGET(params: { loginHistoryIpAddress: string }) {
  return useQuery({
    queryKey: ['login-history-controller', 'readByLoginHistoryIpAddressUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<LoginHistoryReadListResponse>(`/private/login-history/read/by-login-history-ip-address/${params.loginHistoryIpAddress}`);
      return data;
    },
  });
}

/** readByLoginHistoryLatitude */
export function useReadByLoginHistoryLatitudeUsingGET(params: { loginHistoryLatitude: string }) {
  return useQuery({
    queryKey: ['login-history-controller', 'readByLoginHistoryLatitudeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<LoginHistoryReadListResponse>(`/private/login-history/read/by-login-history-latitude/${params.loginHistoryLatitude}`);
      return data;
    },
  });
}

/** readByLoginHistoryLongitude */
export function useReadByLoginHistoryLongitudeUsingGET(params: { loginHistoryLongitude: string }) {
  return useQuery({
    queryKey: ['login-history-controller', 'readByLoginHistoryLongitudeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<LoginHistoryReadListResponse>(`/private/login-history/read/by-login-history-longitude/${params.loginHistoryLongitude}`);
      return data;
    },
  });
}

/** readByLoginHistoryStatus */
export function useReadByLoginHistoryStatusUsingGET(params: { loginHistoryStatus: string }) {
  return useQuery({
    queryKey: ['login-history-controller', 'readByLoginHistoryStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<LoginHistoryReadListResponse>(`/private/login-history/read/by-login-history-status/${params.loginHistoryStatus}`);
      return data;
    },
  });
}

/** readByLoginHistoryUpdatedAt */
export function useReadByLoginHistoryUpdatedAtUsingGET(params: { loginHistoryUpdatedAt: string }) {
  return useQuery({
    queryKey: ['login-history-controller', 'readByLoginHistoryUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<LoginHistoryReadListResponse>(`/private/login-history/read/by-login-history-updated-at/${params.loginHistoryUpdatedAt}`);
      return data;
    },
  });
}

/** readByLoginHistoryUsername */
export function useReadByLoginHistoryUsernameUsingGET(params: { loginHistoryUsername: string }) {
  return useQuery({
    queryKey: ['login-history-controller', 'readByLoginHistoryUsernameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<LoginHistoryReadListResponse>(`/private/login-history/read/by-login-history-username/${params.loginHistoryUsername}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST9Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LoginHistoryUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/login-history/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['login-history-controller'] });
    },
  });
}
