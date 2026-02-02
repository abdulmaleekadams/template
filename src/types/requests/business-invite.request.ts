export interface BusinessInviteRequest {
  businessId: string;
  email?: string;
  role: 'ANALYTICS_VIEWER' | 'BUSINESS_ADMIN' | 'CAMPAIGN_MANAGER' | 'CAMPAIGN_VIEWER';
}
