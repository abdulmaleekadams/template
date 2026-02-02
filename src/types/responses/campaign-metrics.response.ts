import type { GeographicData } from '../models/geographic-data.model';
import type { TimeBasedMetrics } from '../models/time-based-metrics.model';
import type { TopLinkcasterData } from '../models/top-linkcaster-data.model';

export interface CampaignMetricsResponse {
  conversionRate?: number;
  geographicDistribution: GeographicData[];
  impressionsByType: Record<string, number>;
  remainingBudget: number;
  timeBasedMetrics?: TimeBasedMetrics;
  topPerformingLinkcasters: TopLinkcasterData[];
  totalClicks: number;
  totalImpressions: number;
  totalSpend: number;
}
