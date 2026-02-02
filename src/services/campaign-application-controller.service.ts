import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { CampaignApplicationBulkUpdateRequest, CampaignApplicationCreateRequest, CampaignApplicationUpdateRequest } from '@/types/requests';
import type { BaseResponse, CampaignApplicationReadListResponse, CampaignLinkReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignApplicationCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign-application/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignApplicationCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign-application/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** generateTrackingLink */
export function useGenerateTrackingLinkUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { applicationId: string }) => {
      const { data } = await api.post<CampaignLinkReadSingleResponse>(`/dev/private/campaign-application/create/${params.applicationId}/generate-link`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** createCts */
export function useCreateCtsUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignApplicationCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign-application/cts-create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** bulkCreateCts */
export function useBulkCreateCtsUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignApplicationCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign-application/cts-create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** generateTrackingLinkCts */
export function useGenerateTrackingLinkCtsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { applicationId: string }) => {
      const { data } = await api.post<CampaignLinkReadSingleResponse>(`/dev/private/campaign-application/cts-create/${params.applicationId}/generate-link`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** deleteCts */
export function useDeleteCtsUsingDELETE1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/campaign-application/cts-delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** updateCts */
export function useUpdateCtsUsingPUT1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignApplicationUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/campaign-application/cts-update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** bulkUpdateStatusCts */
export function useBulkUpdateStatusCtsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignApplicationBulkUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign-application/cts-update/bulk-update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/campaign-application/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** findCts */
export function useFindCtsUsingGET1(params: { campaignApplicationId?: string; campaignApplicationCampaignId?: string; campaignApplicationLinkCasterProfileId?: string; campaignApplicationStatus?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['campaign-application-controller', 'findCtsUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignApplicationReadListResponse>(`/dev/private/campaign-application/read/cts-find`, { params: { campaignApplicationId: params.campaignApplicationId, campaignApplicationCampaignId: params.campaignApplicationCampaignId, campaignApplicationLinkCasterProfileId: params.campaignApplicationLinkCasterProfileId, campaignApplicationStatus: params.campaignApplicationStatus, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** find */
export function useFindUsingGET1(params: { campaignApplicationId?: string; campaignApplicationCampaignId?: string; campaignApplicationLinkCasterProfileId?: string; campaignApplicationStatus?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['campaign-application-controller', 'findUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignApplicationReadListResponse>(`/dev/private/campaign-application/read/find`, { params: { campaignApplicationId: params.campaignApplicationId, campaignApplicationCampaignId: params.campaignApplicationCampaignId, campaignApplicationLinkCasterProfileId: params.campaignApplicationLinkCasterProfileId, campaignApplicationStatus: params.campaignApplicationStatus, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPUT1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignApplicationUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/campaign-application/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}

/** bulkUpdateStatus */
export function useBulkUpdateStatusUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignApplicationBulkUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign-application/update/bulk-update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-application-controller'] });
    },
  });
}
