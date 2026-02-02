import type { LinkCasterProfileResponse } from './link-caster-profile.response';
import type { SocialMediaAccountResponse } from './social-media-account.response';

export interface LinkCasterProfileDetailsResponse {
  profile: LinkCasterProfileResponse;
  socialMediaAccounts: SocialMediaAccountResponse[];
}
