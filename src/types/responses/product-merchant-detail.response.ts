import type { ProductSalesMetrics } from '../models/product-sales-metrics.model';

export interface ProductMerchantDetailResponse {
  productCreatedAt?: string;
  productDescription?: string;
  productId?: string;
  productImageUrl?: string;
  productName?: string;
  productPrice: number;
  productProductType?: string;
  productStatus?: string;
  productStockQuantity: number;
  productUpdatedAt?: string;
  salesMetrics: ProductSalesMetrics;
}
