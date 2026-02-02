import type { CampaignResponse } from './campaign.response';

export interface CampaignRelatedResponse {
  campaign: CampaignResponse;
  dominantFactors?: string[];
  scoreBreakdown?: Record<string, number>;
  similarityScore: number;
}
