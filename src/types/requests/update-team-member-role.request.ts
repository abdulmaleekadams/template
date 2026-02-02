export interface UpdateTeamMemberRoleRequest {
  role: 'ANALYTICS_VIEWER' | 'BUSINESS_ADMIN' | 'CAMPAIGN_MANAGER' | 'CAMPAIGN_VIEWER';
  teamMemberId: string;
}
