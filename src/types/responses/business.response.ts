export interface BusinessResponse {
  businessCreatedAt?: string;
  businessDescription?: string;
  businessId?: string;
  businessIndustryId?: string;
  businessName?: string;
  businessStatus: 'ACTIVE' | 'DELETED' | 'PENDING' | 'VERIFIED';
  businessTotalSpent: number;
  businessUpdatedAt?: string;
  businessUserId?: string;
  businessWalletId?: string;
  businessWebsite?: string;
}
