export interface CampaignCreateRequest {
  campaignAdvertiserId?: string;
  campaignAllowedRegions?: string[];
  campaignBudget?: number;
  campaignCategoryId?: string;
  campaignCategoryName?: string;
  campaignCreatedAt?: string;
  campaignDescription?: string;
  campaignEndDate?: string;
  campaignImpressionType?: string;
  campaignMediaUrl?: string;
  campaignMediaUrls?: string[];
  campaignPayoutRate?: number;
  campaignRemainingBudget?: number;
  campaignRestrictedRegions?: string[];
  campaignStartDate?: string;
  campaignStatus?: string;
  campaignTargetUrl?: string;
  campaignTitle?: string;
  campaignType?: string;
  campaignUpdatedAt?: string;
  maximumAge?: number;
  minimumAge?: number;
  targetAudience?: string[];
}
