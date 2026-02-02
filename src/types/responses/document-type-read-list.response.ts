import type { DocumentType } from '../models/document-type.model';
import type { Pagination } from '../models/pagination.model';

export interface DocumentTypeReadListResponse {
  data: DocumentType[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
