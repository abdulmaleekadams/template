import type { Director } from '../models/director.model';
import type { Pagination } from '../models/pagination.model';

export interface DirectorReadListResponse {
  data: Director[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
