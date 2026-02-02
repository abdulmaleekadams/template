export interface EarningWithDetailsResponse {
  amount: number;
  campaignId?: string;
  campaignTitle?: string;
  createdAt: string;
  earningId: string;
  impressionDate?: string;
  impressionId?: string;
  impressionType?: 'CPC' | 'DOWNLOAD' | 'REVENUE_SHARE' | 'SIGNUP';
  linkCasterDisplayName?: string;
  linkCasterProfileId: string;
  status: 'CONFIRMED' | 'PAID' | 'PENDING';
}
