export interface ImpressionUpdateRequest {
  impressionCampaignId?: string;
  impressionCity?: string;
  impressionCountry?: string;
  impressionId: string;
  impressionImpressionType?: 'CPC' | 'DOWNLOAD' | 'REVENUE_SHARE' | 'SIGNUP';
  impressionIpAddress?: string;
  impressionIsValid?: boolean;
  impressionLinkCasterProfileId?: string;
  impressionOrderId?: string;
  impressionPayoutAmount?: number;
  impressionUpdatedAt?: string;
  impressionUserAgent?: string;
}
