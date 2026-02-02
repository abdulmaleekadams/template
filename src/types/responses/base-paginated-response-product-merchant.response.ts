import type { ProductMerchantResponse } from './product-merchant.response';

export interface BasePaginatedResponseProductMerchantResponse {
  currentPage: number;
  data: ProductMerchantResponse[];
  pageSize: number;
  responseCode: string;
  responseMessage: string;
  totalPages: number;
  totalRecords: number;
}
