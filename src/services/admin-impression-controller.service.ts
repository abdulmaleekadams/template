import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { FlagSuspiciousImpressionRequest } from '@/types/requests';
import type { BaseResponse, ImpressionAnalyticsReadSingleResponse, SuspiciousImpressionsReadListResponse } from '@/types/responses';

/** detectSuspiciousImpressions */
export function useDetectSuspiciousImpressionsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { linkCasterProfileId?: string; campaignId?: string; startDate?: string; endDate?: string }) => {
      const { data } = await api.post<SuspiciousImpressionsReadListResponse>(`/dev/private/impression-management/create/detect-suspicious`, { params: { linkCasterProfileId: params.linkCasterProfileId, campaignId: params.campaignId, startDate: params.startDate, endDate: params.endDate } });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-impression-controller'] });
    },
  });
}

/** getImpressionAnalytics */
export function useGetImpressionAnalyticsUsingGET(params: { linkCasterProfileId?: string; campaignId?: string; startDate?: string; endDate?: string; impressionType?: 'CPC' | 'DOWNLOAD' | 'REVENUE_SHARE' | 'SIGNUP'; country?: string; isValid?: boolean }) {
  return useQuery({
    queryKey: ['admin-impression-controller', 'getImpressionAnalyticsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ImpressionAnalyticsReadSingleResponse>(`/dev/private/impression-management/read/analytics`, { params: { linkCasterProfileId: params.linkCasterProfileId, campaignId: params.campaignId, startDate: params.startDate, endDate: params.endDate, impressionType: params.impressionType, country: params.country, isValid: params.isValid } });
      return data;
    },
  });
}

/** flagSuspiciousImpression */
export function useFlagSuspiciousImpressionUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { impressionId: string; body: FlagSuspiciousImpressionRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/impression-management/update/${params.impressionId}/flag-suspicious`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-impression-controller'] });
    },
  });
}

/** unflagImpression */
export function useUnflagImpressionUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { impressionId: string }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/impression-management/update/${params.impressionId}/unflag`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-impression-controller'] });
    },
  });
}
