import type { ProductCustomerDetailResponse } from './product-customer-detail.response';

export interface ProductCustomerDetailReadSingleResponse {
  data: ProductCustomerDetailResponse;
  responseCode: string;
  responseMessage: string;
}
