import type { BusinessReadResponse } from './business-read.response';
import type { Pagination } from '../models/pagination.model';

export interface BusinessReadListResponse {
  data?: BusinessReadResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
