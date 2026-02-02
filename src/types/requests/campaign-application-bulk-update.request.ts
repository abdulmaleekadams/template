export interface CampaignApplicationBulkUpdateRequest {
  applicationIds: string[];
  campaignApplicationApplicationMessage?: string;
  campaignApplicationStatus: 'APPROVED' | 'COMPLETED' | 'PENDING' | 'REJECTED';
}
