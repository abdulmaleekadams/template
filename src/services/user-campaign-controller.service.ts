import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { FlagSuspiciousImpressionRequest } from '@/types/requests';
import type { BaseResponse, CampaignReadListResponse, EarningsByCampaignReadSingleResponse, EarningsByDateRangeReadSingleResponse, ImpressionAnalyticsReadSingleResponse } from '@/types/responses';

/** getCreatedCampaignsCts */
export function useGetCreatedCampaignsCtsUsingGET(params: { campaignStatus?: string; campaignType?: string; campaignImpressionType?: string; startDate?: string; endDate?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['user-campaign-controller', 'getCreatedCampaignsCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignReadListResponse>(`/dev/private/user-campaign/cts-read/created`, { params: { campaignStatus: params.campaignStatus, campaignType: params.campaignType, campaignImpressionType: params.campaignImpressionType, startDate: params.startDate, endDate: params.endDate, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getOwnEarningsByCampaign */
export function useGetOwnEarningsByCampaignUsingGET(params: { campaignId: string; startDate?: string; endDate?: string; status?: 'CONFIRMED' | 'PAID' | 'PENDING'; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['user-campaign-controller', 'getOwnEarningsByCampaignUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<EarningsByCampaignReadSingleResponse>(`/dev/private/user-campaign/cts-read/earning/by-campaign`, { params: { campaignId: params.campaignId, startDate: params.startDate, endDate: params.endDate, status: params.status, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getOwnEarningsByDateRange */
export function useGetOwnEarningsByDateRangeUsingGET(params: { startDate: string; endDate: string; status?: 'CONFIRMED' | 'PAID' | 'PENDING'; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['user-campaign-controller', 'getOwnEarningsByDateRangeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<EarningsByDateRangeReadSingleResponse>(`/dev/private/user-campaign/cts-read/earning/by-date-range`, { params: { startDate: params.startDate, endDate: params.endDate, status: params.status, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** exportOwnEarningsReport */
export function useExportOwnEarningsReportUsingGET(params: { campaignId?: string; startDate?: string; endDate?: string; status?: 'CONFIRMED' | 'PAID' | 'PENDING'; format?: string }) {
  return useQuery({
    queryKey: ['user-campaign-controller', 'exportOwnEarningsReportUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<string>(`/dev/private/user-campaign/cts-read/earning/export`, { params: { campaignId: params.campaignId, startDate: params.startDate, endDate: params.endDate, status: params.status, format: params.format } });
      return data;
    },
  });
}

/** getOwnImpressionAnalytics */
export function useGetOwnImpressionAnalyticsUsingGET(params: { campaignId?: string; startDate?: string; endDate?: string; impressionType?: 'CPC' | 'DOWNLOAD' | 'REVENUE_SHARE' | 'SIGNUP'; country?: string; isValid?: boolean }) {
  return useQuery({
    queryKey: ['user-campaign-controller', 'getOwnImpressionAnalyticsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ImpressionAnalyticsReadSingleResponse>(`/dev/private/user-campaign/cts-read/impression/analytics`, { params: { campaignId: params.campaignId, startDate: params.startDate, endDate: params.endDate, impressionType: params.impressionType, country: params.country, isValid: params.isValid } });
      return data;
    },
  });
}

/** getJoinedCampaignsCts */
export function useGetJoinedCampaignsCtsUsingGET(params: { campaignStatus?: string; campaignType?: string; campaignImpressionType?: string; startDate?: string; endDate?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['user-campaign-controller', 'getJoinedCampaignsCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignReadListResponse>(`/dev/private/user-campaign/cts-read/joined`, { params: { campaignStatus: params.campaignStatus, campaignType: params.campaignType, campaignImpressionType: params.campaignImpressionType, startDate: params.startDate, endDate: params.endDate, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** flagOwnSuspiciousImpression */
export function useFlagOwnSuspiciousImpressionUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { impressionId: string; body: FlagSuspiciousImpressionRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/user-campaign/cts-update/impression/flag-suspicious/${params.impressionId}`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-campaign-controller'] });
    },
  });
}
