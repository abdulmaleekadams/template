export interface CampaignApplicationCreateRequest {
  campaignApplicationApplicationMessage?: string;
  campaignApplicationCampaignId: string;
  campaignApplicationCreatedAt?: string;
  campaignApplicationLinkCasterProfileId: string;
  campaignApplicationStatus?: 'APPROVED' | 'COMPLETED' | 'PENDING' | 'REJECTED';
  campaignApplicationUniqueTrackingUrl?: string;
  campaignApplicationUpdatedAt?: string;
}
