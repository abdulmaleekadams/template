import type { CampaignPerformanceData } from '../models/campaign-performance-data.model';
import type { GeographicData } from '../models/geographic-data.model';

export interface ImpressionAnalyticsResponse {
  conversionRates: Record<string, number>;
  deviceBreakdown: Record<string, number>;
  geographicDistribution: GeographicData[];
  hourlyDistribution: Record<string, number>;
  impressionsByType: Record<string, number>;
  suspiciousCount: number;
  timeSeriesData: Record<string, number>;
  topCampaigns: CampaignPerformanceData[];
  totalClicks: number;
  totalConversions: number;
  totalImpressions: number;
  totalRevenue: number;
  validCount: number;
}
