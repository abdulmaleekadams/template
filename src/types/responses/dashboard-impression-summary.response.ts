import type { GeographicData } from '../models/geographic-data.model';
import type { TopCampaignImpressionData } from '../models/top-campaign-impression-data.model';

export interface DashboardImpressionSummaryResponse {
  conversionRates: Record<string, number>;
  geographicDistribution: GeographicData[];
  impressionsByType: Record<string, number>;
  impressionsOverTime: Record<string, number>;
  topPerformingCampaigns: TopCampaignImpressionData[];
  totalImpressions: number;
  totalPayoutAmount: number;
}
