import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { TierCreateRequest, TierDeleteRequest, TierUpdateRequest } from '@/types/requests';
import type { BaseCreateResponse, BaseResponse, TierReadListResponse, TierReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST11Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: TierCreateRequest }) => {
      const { data } = await api.post<BaseCreateResponse>(`/private/tier/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tier-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST10Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: TierCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/tier/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tier-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST16Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: TierDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/tier/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tier-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET18(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['tier-controller', 'readUsingGET18', params],
    queryFn: async () => {
      const { data } = await api.get<TierReadListResponse>(`/private/tier/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByTierId */
export function useReadByTierIdUsingGET1(params: { businessId: string }) {
  return useQuery({
    queryKey: ['tier-controller', 'readByTierIdUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<TierReadSingleResponse>(`/private/tier/read/by-business-id/${params.businessId}`);
      return data;
    },
  });
}

/** readByTierAccountProductCode */
export function useReadByTierAccountProductCodeUsingGET(params: { tierAccountProductCode: string }) {
  return useQuery({
    queryKey: ['tier-controller', 'readByTierAccountProductCodeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<TierReadListResponse>(`/private/tier/read/by-tier-account-product/${params.tierAccountProductCode}`);
      return data;
    },
  });
}

/** readByTierCreatedAt */
export function useReadByTierCreatedAtUsingGET(params: { tierCreatedAt: string }) {
  return useQuery({
    queryKey: ['tier-controller', 'readByTierCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<TierReadListResponse>(`/private/tier/read/by-tier-created-at/${params.tierCreatedAt}`);
      return data;
    },
  });
}

/** readByTierId */
export function useReadByTierIdUsingGET(params: { tierId: number }) {
  return useQuery({
    queryKey: ['tier-controller', 'readByTierIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<TierReadSingleResponse>(`/private/tier/read/by-tier-id/${params.tierId}`);
      return data;
    },
  });
}

/** readByTierName */
export function useReadByTierNameUsingGET(params: { tierName: string }) {
  return useQuery({
    queryKey: ['tier-controller', 'readByTierNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<TierReadListResponse>(`/private/tier/read/by-tier-name/${params.tierName}`);
      return data;
    },
  });
}

/** readByTierStatus */
export function useReadByTierStatusUsingGET(params: { tierStatus: string }) {
  return useQuery({
    queryKey: ['tier-controller', 'readByTierStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<TierReadListResponse>(`/private/tier/read/by-tier-status/${params.tierStatus}`);
      return data;
    },
  });
}

/** readByTierUpdatedAt */
export function useReadByTierUpdatedAtUsingGET(params: { tierUpdatedAt: string }) {
  return useQuery({
    queryKey: ['tier-controller', 'readByTierUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<TierReadListResponse>(`/private/tier/read/by-tier-updated-at/${params.tierUpdatedAt}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST13Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: TierUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/tier/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tier-controller'] });
    },
  });
}
