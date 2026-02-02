import type { GuarantorDocumentType } from '../models/guarantor-document-type.model';

export interface GuarantorDocumentTypeReadSingleResponse {
  data: GuarantorDocumentType;
  responseCode: string;
  responseMessage: string;
}
