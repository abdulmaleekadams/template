import type { CustomerBatch } from '../models/customer-batch.model';
import type { Pagination } from '../models/pagination.model';

export interface CustomerBatchListResponse {
  data: CustomerBatch[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
