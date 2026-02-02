export interface BusinessTeamMemberResponse {
  businessId?: string;
  createdAt?: string;
  invitedBy?: string;
  invitedByName?: string;
  joinedAt?: string;
  role?: 'ANALYTICS_VIEWER' | 'BUSINESS_ADMIN' | 'CAMPAIGN_MANAGER' | 'CAMPAIGN_VIEWER';
  status?: 'ACTIVE' | 'DELETED' | 'INACTIVE';
  teamMemberId?: string;
  updatedAt?: string;
  userEmail?: string;
  userFirstName?: string;
  userId?: string;
  userLastName?: string;
}
