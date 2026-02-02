import type { LinkCasterProfile } from '../models/link-caster-profile.model';

export interface SocialMediaAccountCreateRequest {
  socialMediaAccountEngagementRate?: number;
  socialMediaAccountFollowersCount?: number;
  socialMediaAccountIsVerified?: boolean;
  socialMediaAccountLastUpdated?: string;
  socialMediaAccountLinkCasterProfileId: LinkCasterProfile;
  socialMediaAccountPlatform: 'FACEBOOK' | 'INSTAGRAM' | 'LINKEDIN' | 'TIKTOK' | 'TWITTER' | 'YOUTUBE';
  socialMediaAccountProfileUrl?: string;
  socialMediaAccountUsername?: string;
}
