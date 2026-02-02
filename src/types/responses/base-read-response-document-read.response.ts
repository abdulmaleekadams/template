import type { DocumentReadResponse } from './document-read.response';

export interface BaseReadResponseDocumentReadResponse {
  data: DocumentReadResponse;
  responseCode: string;
  responseMessage: string;
}
