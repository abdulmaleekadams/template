export interface SocialMediaAccountResponse {
  socialMediaAccountEngagementRate?: number;
  socialMediaAccountFollowersCount?: number;
  socialMediaAccountId?: string;
  socialMediaAccountIsVerified: boolean;
  socialMediaAccountLastUpdated?: string;
  socialMediaAccountLinkCasterProfileId?: string;
  socialMediaAccountPlatform?: 'FACEBOOK' | 'INSTAGRAM' | 'LINKEDIN' | 'TIKTOK' | 'TWITTER' | 'YOUTUBE';
  socialMediaAccountProfileUrl?: string;
  socialMediaAccountUsername?: string;
}
