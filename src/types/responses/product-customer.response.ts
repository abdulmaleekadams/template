export interface ProductCustomerResponse {
  isInStock: boolean;
  productId?: string;
  productImageUrl?: string;
  productName?: string;
  productPrice: number;
  productStockQuantity: number;
  storeId?: string;
  storeName?: string;
}
