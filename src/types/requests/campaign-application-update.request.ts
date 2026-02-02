export interface CampaignApplicationUpdateRequest {
  campaignApplicationApplicationMessage?: string;
  campaignApplicationCampaignId?: string;
  campaignApplicationId: string;
  campaignApplicationLinkCasterProfileId?: string;
  campaignApplicationStatus?: 'APPROVED' | 'COMPLETED' | 'PENDING' | 'REJECTED';
  campaignApplicationUniqueTrackingUrl?: string;
  campaignApplicationUpdatedAt?: string;
}
