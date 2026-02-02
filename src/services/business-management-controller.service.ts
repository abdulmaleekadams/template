import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { BusinessCreateRequest, BusinessUpdateRequest } from '@/types/requests';
import type { BaseResponse, BusinessOverviewReadSingleResponse, BusinessReadListResponse, BusinessReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/business-management/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/business-management/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** autoVerifyBusiness */
export function useAutoVerifyBusinessUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { businessId: string }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/business-management/create/${params.businessId}/auto-verify`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** createCts */
export function useCreateCtsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/business-management/cts-create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** bulkCreateCts */
export function useBulkCreateCtsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/business-management/cts-create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** autoVerifyBusinessCts */
export function useAutoVerifyBusinessCtsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { businessId: string }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/business-management/cts-create/${params.businessId}/auto-verify`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** deleteCts */
export function useDeleteCtsUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/business-management/cts-delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** readCts */
export function useReadCtsUsingGET(params: { limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['business-management-controller', 'readCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/dev/private/business-management/cts-read`, { params: { limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** findCts */
export function useFindCtsUsingGET(params: { businessId?: string; businessUserId?: string; businessStatus?: 'ACTIVE' | 'DELETED' | 'PENDING' | 'VERIFIED'; hasCreatedCampaigns?: boolean; hasJoinedCampaigns?: boolean; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['business-management-controller', 'findCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/dev/private/business-management/cts-read/find`, { params: { businessId: params.businessId, businessUserId: params.businessUserId, businessStatus: params.businessStatus, hasCreatedCampaigns: params.hasCreatedCampaigns, hasJoinedCampaigns: params.hasJoinedCampaigns, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getByIdCts */
export function useGetByIdCtsUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-management-controller', 'getByIdCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadSingleResponse>(`/dev/private/business-management/cts-read/${params.businessId}`);
      return data;
    },
  });
}

/** getOverviewCts */
export function useGetOverviewCtsUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-management-controller', 'getOverviewCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessOverviewReadSingleResponse>(`/dev/private/business-management/cts-read/${params.businessId}/overview`);
      return data;
    },
  });
}

/** updateCts */
export function useUpdateCtsUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/business-management/cts-update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** verifyBusinessCts */
export function useVerifyBusinessCtsUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { businessId: string; verified: boolean; reason?: string }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/business-management/cts-update/${params.businessId}/verify`, { params: { verified: params.verified, reason: params.reason } });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/business-management/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET(params: { limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['business-management-controller', 'readUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/dev/private/business-management/read`, { params: { limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** find */
export function useFindUsingGET(params: { businessId?: string; businessUserId?: string; businessStatus?: 'ACTIVE' | 'DELETED' | 'PENDING' | 'VERIFIED'; hasCreatedCampaigns?: boolean; hasJoinedCampaigns?: boolean; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['business-management-controller', 'findUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/dev/private/business-management/read/find`, { params: { businessId: params.businessId, businessUserId: params.businessUserId, businessStatus: params.businessStatus, hasCreatedCampaigns: params.hasCreatedCampaigns, hasJoinedCampaigns: params.hasJoinedCampaigns, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getOverview */
export function useGetOverviewUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-management-controller', 'getOverviewUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessOverviewReadSingleResponse>(`/dev/private/business-management/read/${params.businessId}/overview`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/business-management/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** verifyBusiness */
export function useVerifyBusinessUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { businessId: string; verified: boolean; reason?: string }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/business-management/update/${params.businessId}/verify`, { params: { verified: params.verified, reason: params.reason } });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-management-controller'] });
    },
  });
}

/** getById */
export function useGetByIdUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-management-controller', 'getByIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadSingleResponse>(`/dev/private/business-management/${params.businessId}`);
      return data;
    },
  });
}
