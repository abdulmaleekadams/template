import type { DashboardCampaignSummaryResponse } from './dashboard-campaign-summary.response';

export interface DashboardCampaignSummaryReadSingleResponse {
  data: DashboardCampaignSummaryResponse;
  responseCode: string;
  responseMessage: string;
}
