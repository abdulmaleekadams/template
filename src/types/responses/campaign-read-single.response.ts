import type { CampaignResponse } from './campaign.response';

export interface CampaignReadSingleResponse {
  data: CampaignResponse;
  responseCode: string;
  responseMessage: string;
}
