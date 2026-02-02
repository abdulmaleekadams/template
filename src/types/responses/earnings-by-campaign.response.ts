import type { EarningWithDetailsResponse } from './earning-with-details.response';

export interface EarningsByCampaignResponse {
  campaignId: string;
  campaignTitle?: string;
  earnings: EarningWithDetailsResponse[];
  earningsCount: number;
  totalEarnings: number;
}
