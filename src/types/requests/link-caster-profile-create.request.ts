export interface LinkCasterProfileCreateRequest {
  linkCasterProfileAvailableBalance?: number;
  linkCasterProfileBio?: string;
  linkCasterProfileCreatedAt?: string;
  linkCasterProfileDisplayName?: string;
  linkCasterProfileSuccessfulCampaigns?: number;
  linkCasterProfileTotalCampaigns?: number;
  linkCasterProfileTotalEarnings?: number;
  linkCasterProfileUpdatedAt?: string;
  linkCasterProfileUserId: string;
  linkCasterProfileVerificationStatus?: 'ACTIVE' | 'DELETED' | 'PENDING' | 'VERIFIED';
}
