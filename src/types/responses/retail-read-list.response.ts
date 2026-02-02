import type { Pagination } from '../models/pagination.model';
import type { Retail } from '../models/retail.model';

export interface RetailReadListResponse {
  data: Retail[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
