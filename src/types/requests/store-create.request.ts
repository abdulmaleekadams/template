export interface StoreCreateRequest {
  storeAdvertiserProfileId?: string;
  storeBannerUrl?: string;
  storeCreatedAt?: string;
  storeDescription?: string;
  storeLogoUrl?: string;
  storeStatus?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  storeStoreName?: string;
  storeStoreUrl?: string;
  storeTotalOrders?: number;
  storeTotalSales?: number;
}
