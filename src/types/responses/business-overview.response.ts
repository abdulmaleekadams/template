import type { CampaignCounts } from '../models/campaign-counts.model';
import type { CampaignPerformanceSummary } from '../models/campaign-performance-summary.model';
import type { GeographicData } from '../models/geographic-data.model';
import type { RecentActivityItem } from '../models/recent-activity-item.model';
import type { TopLinkcasterData } from '../models/top-linkcaster-data.model';

export interface BusinessOverviewResponse {
  activeCampaignsCount: number;
  campaignPerformanceSummary: CampaignPerformanceSummary;
  geographicDistribution: GeographicData[];
  impressionsByType: Record<string, number>;
  pendingInvitationsCount: number;
  recentActivity: RecentActivityItem[];
  teamMembersCount: number;
  topPerformingLinkcasters: TopLinkcasterData[];
  totalCampaigns: CampaignCounts;
  totalSpent: number;
  walletBalance: number;
}
