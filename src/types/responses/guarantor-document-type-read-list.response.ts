import type { GuarantorDocumentType } from '../models/guarantor-document-type.model';
import type { Pagination } from '../models/pagination.model';

export interface GuarantorDocumentTypeReadListResponse {
  data: GuarantorDocumentType[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
