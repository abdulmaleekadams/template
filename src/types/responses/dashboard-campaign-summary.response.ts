import type { CampaignEndingSoonData } from '../models/campaign-ending-soon-data.model';
import type { CampaignStatusCounts } from '../models/campaign-status-counts.model';
import type { TopCampaignData } from '../models/top-campaign-data.model';

export interface DashboardCampaignSummaryResponse {
  averageCampaignBudget: number;
  campaignsByStatus: Record<string, number>;
  campaignsCreatedInRange: number;
  campaignsEndingSoon: CampaignEndingSoonData[];
  topPerformingCampaigns: TopCampaignData[];
  totalBudgetAllocated: number;
  totalCampaigns: CampaignStatusCounts;
  totalSpent: number;
}
