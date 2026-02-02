import type { Pagination } from './pagination.model';
import type { VerifiedDocumentLog } from './verified-document-log.model';

export interface BaseReadListResponseVerifiedDocumentLog {
  data: VerifiedDocumentLog[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
