export interface CampaignApplicationResponse {
  campaignApplicationApplicationMessage?: string;
  campaignApplicationCampaignId?: string;
  campaignApplicationCreatedAt?: string;
  campaignApplicationId?: string;
  campaignApplicationLinkCasterProfileId?: string;
  campaignApplicationStatus?: 'APPROVED' | 'COMPLETED' | 'PENDING' | 'REJECTED';
  campaignApplicationUniqueTrackingUrl?: string;
  campaignApplicationUpdatedAt?: string;
  campaignStatus?: string;
  campaignTitle?: string;
  linkCasterDisplayName?: string;
  linkCasterVerificationStatus?: string;
}
