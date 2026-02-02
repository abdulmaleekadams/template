import type { DocumentReadResponse } from './document-read.response';
import type { Pagination } from '../models/pagination.model';

export interface BaseReadListResponseDocumentReadResponse {
  data: DocumentReadResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
