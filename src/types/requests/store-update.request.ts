export interface StoreUpdateRequest {
  storeAdvertiserProfileId?: string;
  storeBannerUrl?: string;
  storeDescription?: string;
  storeId: number;
  storeLogoUrl?: string;
  storeStatus?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  storeStoreName?: string;
  storeStoreUrl?: string;
  storeTotalOrders?: number;
  storeTotalSales?: number;
}
