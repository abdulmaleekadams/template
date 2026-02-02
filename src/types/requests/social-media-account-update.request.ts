import type { LinkCasterProfile } from '../models/link-caster-profile.model';

export interface SocialMediaAccountUpdateRequest {
  socialMediaAccountEngagementRate?: number;
  socialMediaAccountFollowersCount?: number;
  socialMediaAccountId?: string;
  socialMediaAccountIsVerified?: boolean;
  socialMediaAccountLastUpdated?: string;
  socialMediaAccountLinkCasterProfileId?: LinkCasterProfile;
  socialMediaAccountPlatform?: 'FACEBOOK' | 'INSTAGRAM' | 'LINKEDIN' | 'TIKTOK' | 'TWITTER' | 'YOUTUBE';
  socialMediaAccountProfileUrl?: string;
  socialMediaAccountUsername?: string;
}
