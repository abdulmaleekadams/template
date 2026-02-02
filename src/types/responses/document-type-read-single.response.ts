import type { DocumentType } from '../models/document-type.model';

export interface DocumentTypeReadSingleResponse {
  data: DocumentType;
  responseCode: string;
  responseMessage: string;
}
