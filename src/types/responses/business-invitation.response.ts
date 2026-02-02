export interface BusinessInvitationResponse {
  businessId?: string;
  businessName?: string;
  createdAt?: string;
  email?: string;
  expiresAt?: string;
  invitationId?: string;
  invitedBy?: string;
  invitedByName?: string;
  isExpired: boolean;
  role?: 'ANALYTICS_VIEWER' | 'BUSINESS_ADMIN' | 'CAMPAIGN_MANAGER' | 'CAMPAIGN_VIEWER';
  status?: 'ACCEPTED' | 'EXPIRED' | 'PENDING' | 'REJECTED';
  token?: string;
  updatedAt?: string;
}
