import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { ModuleCreateRequest, ModuleDeleteRequest, ModuleUpdateRequest } from '@/types/requests';
import type { BaseResponse, ModuleReadListResponse, ModuleReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST8Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ModuleCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/module/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['module-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST7Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ModuleCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/module/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['module-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST11Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ModuleDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/module/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['module-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET13() {
  return useQuery({
    queryKey: ['module-controller', 'readUsingGET13'],
    queryFn: async () => {
      const { data } = await api.get<ModuleReadListResponse>(`/private/module/read`);
      return data;
    },
  });
}

/** readByModuleCreatedAt */
export function useReadByModuleCreatedAtUsingGET(params: { moduleCreatedAt: string }) {
  return useQuery({
    queryKey: ['module-controller', 'readByModuleCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ModuleReadListResponse>(`/private/module/read/by-module-created-at/${params.moduleCreatedAt}`);
      return data;
    },
  });
}

/** readByModuleDescription */
export function useReadByModuleDescriptionUsingGET(params: { moduleDescription: string }) {
  return useQuery({
    queryKey: ['module-controller', 'readByModuleDescriptionUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ModuleReadListResponse>(`/private/module/read/by-module-description/${params.moduleDescription}`);
      return data;
    },
  });
}

/** readByModuleId */
export function useReadByModuleIdUsingGET(params: { moduleId: number }) {
  return useQuery({
    queryKey: ['module-controller', 'readByModuleIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ModuleReadSingleResponse>(`/private/module/read/by-module-id/${params.moduleId}`);
      return data;
    },
  });
}

/** readByModuleName */
export function useReadByModuleNameUsingGET(params: { moduleName: string }) {
  return useQuery({
    queryKey: ['module-controller', 'readByModuleNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ModuleReadListResponse>(`/private/module/read/by-module-name/${params.moduleName}`);
      return data;
    },
  });
}

/** readByModuleStatus */
export function useReadByModuleStatusUsingGET(params: { moduleStatus: string }) {
  return useQuery({
    queryKey: ['module-controller', 'readByModuleStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ModuleReadListResponse>(`/private/module/read/by-module-status/${params.moduleStatus}`);
      return data;
    },
  });
}

/** readByModuleUpdatedAt */
export function useReadByModuleUpdatedAtUsingGET(params: { moduleUpdatedAt: string }) {
  return useQuery({
    queryKey: ['module-controller', 'readByModuleUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ModuleReadListResponse>(`/private/module/read/by-module-updated-at/${params.moduleUpdatedAt}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST10Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ModuleUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/module/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['module-controller'] });
    },
  });
}
