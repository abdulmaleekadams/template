import type { ConfigReadResponse } from './config-read.response';
import type { Pagination } from '../models/pagination.model';

export interface BaseReadListResponseConfigReadResponse {
  data: ConfigReadResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
