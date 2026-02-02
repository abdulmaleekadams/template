export interface ProductUpdateRequest {
  productDescription?: string;
  productId: string;
  productImageUrl?: string;
  productName?: string;
  productPrice?: number;
  productProductType?: string;
  productStatus?: 'ACTIVE' | 'DELETED' | 'INACTIVE' | 'PENDING' | 'SUSPENDED';
  productStockQuantity?: number;
  productStoreId?: string;
  productUpdatedAt?: string;
}
