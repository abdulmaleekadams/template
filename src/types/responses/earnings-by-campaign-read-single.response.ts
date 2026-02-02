import type { EarningsByCampaignResponse } from './earnings-by-campaign.response';

export interface EarningsByCampaignReadSingleResponse {
  data: EarningsByCampaignResponse;
  responseCode: string;
  responseMessage: string;
}
