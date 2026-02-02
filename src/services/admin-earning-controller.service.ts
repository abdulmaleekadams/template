import { useQuery } from '@tanstack/react-query';
import { api } from './api.service';
import type { EarningsByCampaignReadSingleResponse, EarningsByDateRangeReadSingleResponse } from '@/types/responses';

/** getEarningsByCampaign */
export function useGetEarningsByCampaignUsingGET(params: { campaignId: string; linkCasterProfileId?: string; startDate?: string; endDate?: string; status?: 'CONFIRMED' | 'PAID' | 'PENDING'; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['admin-earning-controller', 'getEarningsByCampaignUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<EarningsByCampaignReadSingleResponse>(`/dev/private/earning-management/read/by-campaign`, { params: { campaignId: params.campaignId, linkCasterProfileId: params.linkCasterProfileId, startDate: params.startDate, endDate: params.endDate, status: params.status, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getEarningsByDateRange */
export function useGetEarningsByDateRangeUsingGET(params: { startDate: string; endDate: string; linkCasterProfileId?: string; status?: 'CONFIRMED' | 'PAID' | 'PENDING'; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['admin-earning-controller', 'getEarningsByDateRangeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<EarningsByDateRangeReadSingleResponse>(`/dev/private/earning-management/read/by-date-range`, { params: { startDate: params.startDate, endDate: params.endDate, linkCasterProfileId: params.linkCasterProfileId, status: params.status, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** exportEarningsReport */
export function useExportEarningsReportUsingGET(params: { linkCasterProfileId?: string; campaignId?: string; startDate?: string; endDate?: string; status?: 'CONFIRMED' | 'PAID' | 'PENDING'; format?: string }) {
  return useQuery({
    queryKey: ['admin-earning-controller', 'exportEarningsReportUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<string>(`/dev/private/earning-management/read/export`, { params: { linkCasterProfileId: params.linkCasterProfileId, campaignId: params.campaignId, startDate: params.startDate, endDate: params.endDate, status: params.status, format: params.format } });
      return data;
    },
  });
}
