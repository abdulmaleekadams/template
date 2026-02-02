import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { CampaignCategoryCreateRequest, CampaignCategoryUpdateRequest } from '@/types/requests';
import type { BaseResponse, CampaignCategoryReadListResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignCategoryCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign-category/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-category-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignCategoryCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/campaign-category/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-category-controller'] });
    },
  });
}

/** readCts */
export function useReadCtsUsingGET1(params: { campaignCategoryId?: string; campaignCategoryName?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['campaign-category-controller', 'readCtsUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignCategoryReadListResponse>(`/dev/private/campaign-category/cts-read`, { params: { campaignCategoryId: params.campaignCategoryId, campaignCategoryName: params.campaignCategoryName, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** delete */
export function useDeleteUsingDELETE2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/campaign-category/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-category-controller'] });
    },
  });
}

/** update */
export function useUpdateUsingPUT2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CampaignCategoryUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/campaign-category/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-category-controller'] });
    },
  });
}
