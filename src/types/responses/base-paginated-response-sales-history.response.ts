import type { SalesHistoryResponse } from './sales-history.response';

export interface BasePaginatedResponseSalesHistoryResponse {
  currentPage: number;
  data: SalesHistoryResponse[];
  pageSize: number;
  responseCode: string;
  responseMessage: string;
  totalPages: number;
  totalRecords: number;
}
