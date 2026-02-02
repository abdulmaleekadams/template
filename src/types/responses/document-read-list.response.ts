import type { Document } from '../models/document.model';
import type { Pagination } from '../models/pagination.model';

export interface DocumentReadListResponse {
  data: Document[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
