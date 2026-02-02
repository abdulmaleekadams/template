export interface BusinessResponseWithoutWallet {
  businessCreatedAt?: string;
  businessDescription?: string;
  businessId?: string;
  businessIndustryId?: string;
  businessLogoUrl?: string;
  businessName?: string;
  businessStatus: 'ACTIVE' | 'DELETED' | 'PENDING' | 'VERIFIED';
  businessTotalSpent: number;
  businessUpdatedAt?: string;
  businessUserId?: string;
  businessWebsite?: string;
}
