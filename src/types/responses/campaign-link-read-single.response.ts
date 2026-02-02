import type { CampaignLinkResponse } from './campaign-link.response';

export interface CampaignLinkReadSingleResponse {
  data: CampaignLinkResponse;
  responseCode: string;
  responseMessage: string;
}
