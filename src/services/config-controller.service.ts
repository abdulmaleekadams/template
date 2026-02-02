import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { ConfigCreateRequest, ConfigDeleteRequest, ConfigUpdateRequest } from '@/types/requests';
import type { BaseReadListResponseConfigReadResponse, BaseResponse, ConfigCodeListResponse, ConfigReadListResponse, ConfigReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ConfigCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/config/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['config-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ConfigCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/config/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['config-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ConfigDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/config/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['config-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET4(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['config-controller', 'readUsingGET4', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadListResponseConfigReadResponse>(`/private/config/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByConfigCode */
export function useReadByConfigCodeUsingGET(params: { configCode: string }) {
  return useQuery({
    queryKey: ['config-controller', 'readByConfigCodeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ConfigReadSingleResponse>(`/private/config/read/by-config-code/${params.configCode}`);
      return data;
    },
  });
}

/** readByConfigCreatedAt */
export function useReadByConfigCreatedAtUsingGET(params: { configCreatedAt: string }) {
  return useQuery({
    queryKey: ['config-controller', 'readByConfigCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ConfigReadListResponse>(`/private/config/read/by-config-created-at/${params.configCreatedAt}`);
      return data;
    },
  });
}

/** readByConfigId */
export function useReadByConfigIdUsingGET(params: { configId: number }) {
  return useQuery({
    queryKey: ['config-controller', 'readByConfigIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ConfigReadSingleResponse>(`/private/config/read/by-config-id/${params.configId}`);
      return data;
    },
  });
}

/** readByConfigName */
export function useReadByConfigNameUsingGET(params: { configName: string }) {
  return useQuery({
    queryKey: ['config-controller', 'readByConfigNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ConfigReadListResponse>(`/private/config/read/by-config-name/${params.configName}`);
      return data;
    },
  });
}

/** readByConfigStatus */
export function useReadByConfigStatusUsingGET(params: { configStatus: string }) {
  return useQuery({
    queryKey: ['config-controller', 'readByConfigStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ConfigReadListResponse>(`/private/config/read/by-config-status/${params.configStatus}`);
      return data;
    },
  });
}

/** readByConfigUpdatedAt */
export function useReadByConfigUpdatedAtUsingGET(params: { configUpdatedAt: string }) {
  return useQuery({
    queryKey: ['config-controller', 'readByConfigUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ConfigReadListResponse>(`/private/config/read/by-config-updated-at/${params.configUpdatedAt}`);
      return data;
    },
  });
}

/** getConfigCodes */
export function useGetConfigCodesUsingGET() {
  return useQuery({
    queryKey: ['config-controller', 'getConfigCodesUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<ConfigCodeListResponse>(`/private/config/read/config-codes`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ConfigUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/config/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['config-controller'] });
    },
  });
}
