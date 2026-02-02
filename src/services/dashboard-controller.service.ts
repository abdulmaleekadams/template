import { useQuery } from '@tanstack/react-query';
import { api } from './api.service';
import type { DashboardActivitySummaryReadSingleResponse, DashboardCampaignSummaryReadSingleResponse, DashboardImpressionSummaryReadSingleResponse, DashboardOverviewResponse, DashboardQuicklinksReadSingleResponse } from '@/types/responses';

/** getActivitySummaryCts */
export function useGetActivitySummaryCtsUsingGET(params: { startDate?: string; endDate?: string; limit?: number }) {
  return useQuery({
    queryKey: ['dashboard-controller', 'getActivitySummaryCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DashboardActivitySummaryReadSingleResponse>(`/dev/private/dashboard/cts-read/activity-summary`, { params: { startDate: params.startDate, endDate: params.endDate, limit: params.limit } });
      return data;
    },
  });
}

/** getCampaignSummaryCts */
export function useGetCampaignSummaryCtsUsingGET(params: { startDate?: string; endDate?: string }) {
  return useQuery({
    queryKey: ['dashboard-controller', 'getCampaignSummaryCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DashboardCampaignSummaryReadSingleResponse>(`/dev/private/dashboard/cts-read/campaign-summary`, { params: { startDate: params.startDate, endDate: params.endDate } });
      return data;
    },
  });
}

/** getImpressionSummaryCts */
export function useGetImpressionSummaryCtsUsingGET(params: { startDate?: string; endDate?: string }) {
  return useQuery({
    queryKey: ['dashboard-controller', 'getImpressionSummaryCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DashboardImpressionSummaryReadSingleResponse>(`/dev/private/dashboard/cts-read/impression-summary`, { params: { startDate: params.startDate, endDate: params.endDate } });
      return data;
    },
  });
}

/** getOverviewCts */
export function useGetOverviewCtsUsingGET1() {
  return useQuery({
    queryKey: ['dashboard-controller', 'getOverviewCtsUsingGET1'],
    queryFn: async () => {
      const { data } = await api.get<DashboardOverviewResponse>(`/dev/private/dashboard/cts-read/overview`);
      return data;
    },
  });
}

/** getQuicklinksCts */
export function useGetQuicklinksCtsUsingGET(params: { limit?: number }) {
  return useQuery({
    queryKey: ['dashboard-controller', 'getQuicklinksCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DashboardQuicklinksReadSingleResponse>(`/dev/private/dashboard/cts-read/quicklinks`, { params: { limit: params.limit } });
      return data;
    },
  });
}

/** getActivitySummary */
export function useGetActivitySummaryUsingGET(params: { startDate?: string; endDate?: string; limit?: number }) {
  return useQuery({
    queryKey: ['dashboard-controller', 'getActivitySummaryUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DashboardActivitySummaryReadSingleResponse>(`/dev/private/dashboard/read/activity-summary`, { params: { startDate: params.startDate, endDate: params.endDate, limit: params.limit } });
      return data;
    },
  });
}

/** getCampaignSummary */
export function useGetCampaignSummaryUsingGET(params: { startDate?: string; endDate?: string }) {
  return useQuery({
    queryKey: ['dashboard-controller', 'getCampaignSummaryUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DashboardCampaignSummaryReadSingleResponse>(`/dev/private/dashboard/read/campaign-summary`, { params: { startDate: params.startDate, endDate: params.endDate } });
      return data;
    },
  });
}

/** getImpressionSummary */
export function useGetImpressionSummaryUsingGET(params: { startDate?: string; endDate?: string }) {
  return useQuery({
    queryKey: ['dashboard-controller', 'getImpressionSummaryUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DashboardImpressionSummaryReadSingleResponse>(`/dev/private/dashboard/read/impression-summary`, { params: { startDate: params.startDate, endDate: params.endDate } });
      return data;
    },
  });
}

/** getOverview */
export function useGetOverviewUsingGET1() {
  return useQuery({
    queryKey: ['dashboard-controller', 'getOverviewUsingGET1'],
    queryFn: async () => {
      const { data } = await api.get<DashboardOverviewResponse>(`/dev/private/dashboard/read/overview`);
      return data;
    },
  });
}

/** getQuicklinks */
export function useGetQuicklinksUsingGET(params: { limit?: number }) {
  return useQuery({
    queryKey: ['dashboard-controller', 'getQuicklinksUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DashboardQuicklinksReadSingleResponse>(`/dev/private/dashboard/read/quicklinks`, { params: { limit: params.limit } });
      return data;
    },
  });
}
