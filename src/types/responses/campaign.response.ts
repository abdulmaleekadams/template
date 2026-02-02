import type { BusinessResponseWithoutWallet } from '../models/business-response-without-wallet.model';
import type { CampaignCategoryResponse } from './campaign-category.response';

export interface CampaignResponse {
  business?: BusinessResponseWithoutWallet;
  campaignAdvertiserId?: string;
  campaignAllowedRegions: string[];
  campaignBudget: number;
  campaignCategory?: CampaignCategoryResponse;
  campaignCreatedAt?: string;
  campaignDescription?: string;
  campaignEndDate?: string;
  campaignId?: string;
  campaignImpressionType?: string;
  campaignMediaUrl?: string;
  campaignMediaUrls: string[];
  campaignPayoutRate: number;
  campaignRemainingBudget: number;
  campaignRestrictedRegions: string[];
  campaignStartDate?: string;
  campaignStatus?: string;
  campaignTargetUrl?: string;
  campaignTitle?: string;
  campaignType?: string;
  campaignUpdatedAt?: string;
  hasJoinedCampaign: boolean;
  isCreatedByUser: boolean;
  maximumAge?: number;
  minimumAge?: number;
  targetAudience: string[];
}
