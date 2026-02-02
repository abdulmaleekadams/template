import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { CampaignCreateRequest, CampaignUpdateRequest } from '@/types/requests';
import type { BaseResponse, CampaignMetricsReadSingleResponse, CampaignReadListResponse, CampaignReadSingleResponse, CampaignRelatedReadListResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-controller'] });
    },
  });
}

/** createCts */
export function useCreateCtsUsingPOST2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign/cts-create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-controller'] });
    },
  });
}

/** bulkCreateCts */
export function useBulkCreateCtsUsingPOST2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign/cts-create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-controller'] });
    },
  });
}

/** deleteCts */
export function useDeleteCtsUsingDELETE2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/campaign/cts-delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-controller'] });
    },
  });
}

/** findByAdvertiserIdCts */
export function useFindByAdvertiserIdCtsUsingGET(params: { advertiserId?: string }) {
  return useQuery({
    queryKey: ['campaign-controller', 'findByAdvertiserIdCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignReadListResponse>(`/dev/private/campaign/cts-read/advertiser`, { params: { advertiserId: params.advertiserId } });
      return data;
    },
  });
}

/** getByIdCts */
export function useGetByIdCtsUsingGET1(params: { campaignId: string }) {
  return useQuery({
    queryKey: ['campaign-controller', 'getByIdCtsUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignReadSingleResponse>(`/dev/private/campaign/cts-read/${params.campaignId}`);
      return data;
    },
  });
}

/** getMetricsCts */
export function useGetMetricsCtsUsingGET(params: { campaignId: string }) {
  return useQuery({
    queryKey: ['campaign-controller', 'getMetricsCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignMetricsReadSingleResponse>(`/dev/private/campaign/cts-read/${params.campaignId}/metrics`);
      return data;
    },
  });
}

/** getRelatedCampaignsCts */
export function useGetRelatedCampaignsCtsUsingGET(params: { campaignId: string; limit?: number; offset?: number; minScore?: number }) {
  return useQuery({
    queryKey: ['campaign-controller', 'getRelatedCampaignsCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignRelatedReadListResponse>(`/dev/private/campaign/cts-read/${params.campaignId}/related`, { params: { limit: params.limit, offset: params.offset, minScore: params.minScore } });
      return data;
    },
  });
}

/** updateCts */
export function useUpdateCtsUsingPUT2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/campaign/cts-update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/campaign/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-controller'] });
    },
  });
}

/** findByAdvertiserId */
export function useFindByAdvertiserIdUsingGET(params: { advertiserId?: string }) {
  return useQuery({
    queryKey: ['campaign-controller', 'findByAdvertiserIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignReadListResponse>(`/dev/private/campaign/read/advertiser`, { params: { advertiserId: params.advertiserId } });
      return data;
    },
  });
}

/** findCts */
export function useFindCtsUsingGET2(params: { campaignId?: string; campaignAdvertiserId?: string; campaignStatus?: string; hasJoined?: boolean; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['campaign-controller', 'findCtsUsingGET2', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignReadListResponse>(`/dev/private/campaign/read/cts-find`, { params: { campaignId: params.campaignId, campaignAdvertiserId: params.campaignAdvertiserId, campaignStatus: params.campaignStatus, hasJoined: params.hasJoined, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** find */
export function useFindUsingGET2(params: { campaignId?: string; campaignAdvertiserId?: string; campaignStatus?: string; hasJoined?: boolean; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['campaign-controller', 'findUsingGET2', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignReadListResponse>(`/dev/private/campaign/read/find`, { params: { campaignId: params.campaignId, campaignAdvertiserId: params.campaignAdvertiserId, campaignStatus: params.campaignStatus, hasJoined: params.hasJoined, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getMetrics */
export function useGetMetricsUsingGET(params: { campaignId: string }) {
  return useQuery({
    queryKey: ['campaign-controller', 'getMetricsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignMetricsReadSingleResponse>(`/dev/private/campaign/read/${params.campaignId}/metrics`);
      return data;
    },
  });
}

/** getRelatedCampaigns */
export function useGetRelatedCampaignsUsingGET(params: { campaignId: string; limit?: number; offset?: number; minScore?: number }) {
  return useQuery({
    queryKey: ['campaign-controller', 'getRelatedCampaignsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignRelatedReadListResponse>(`/dev/private/campaign/read/${params.campaignId}/related`, { params: { limit: params.limit, offset: params.offset, minScore: params.minScore } });
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPUT3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/campaign/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-controller'] });
    },
  });
}
