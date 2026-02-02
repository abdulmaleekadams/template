export interface ImpressionCreateRequest {
  impressionCampaignId: string;
  impressionCity?: string;
  impressionCountry?: string;
  impressionCreatedAt?: string;
  impressionImpressionType: 'CPC' | 'DOWNLOAD' | 'REVENUE_SHARE' | 'SIGNUP';
  impressionIpAddress?: string;
  impressionIsValid?: boolean;
  impressionLinkCasterProfileId: string;
  impressionOrderId?: string;
  impressionPayoutAmount?: number;
  impressionUpdatedAt?: string;
  impressionUserAgent?: string;
}
