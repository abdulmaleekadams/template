import type { ProductCustomerResponse } from './product-customer.response';

export interface BasePaginatedResponseProductCustomerResponse {
  currentPage: number;
  data: ProductCustomerResponse[];
  pageSize: number;
  responseCode: string;
  responseMessage: string;
  totalPages: number;
  totalRecords: number;
}
