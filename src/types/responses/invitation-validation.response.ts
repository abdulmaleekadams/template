export interface InvitationValidationResponse {
  businessName?: string;
  email?: string;
  isExpired: boolean;
  isValid: boolean;
  message?: string;
  role?: 'ANALYTICS_VIEWER' | 'BUSINESS_ADMIN' | 'CAMPAIGN_MANAGER' | 'CAMPAIGN_VIEWER';
}
