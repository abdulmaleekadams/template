import type { CampaignMetricsResponse } from './campaign-metrics.response';

export interface CampaignMetricsReadSingleResponse {
  data: CampaignMetricsResponse;
  responseCode: string;
  responseMessage: string;
}
