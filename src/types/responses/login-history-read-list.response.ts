import type { LoginHistory } from '../models/login-history.model';
import type { Pagination } from '../models/pagination.model';

export interface LoginHistoryReadListResponse {
  data: LoginHistory[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
