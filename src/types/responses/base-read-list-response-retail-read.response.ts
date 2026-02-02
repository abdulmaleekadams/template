import type { Pagination } from '../models/pagination.model';
import type { RetailReadResponse } from './retail-read.response';

export interface BaseReadListResponseRetailReadResponse {
  data: RetailReadResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
