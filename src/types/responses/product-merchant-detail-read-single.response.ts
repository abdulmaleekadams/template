import type { ProductMerchantDetailResponse } from './product-merchant-detail.response';

export interface ProductMerchantDetailReadSingleResponse {
  data: ProductMerchantDetailResponse;
  responseCode: string;
  responseMessage: string;
}
