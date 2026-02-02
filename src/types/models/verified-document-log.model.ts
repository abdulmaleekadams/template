import type { DocumentVerificationRequest } from '../requests/document-verification.request';
import type { StandardVerificationResponse } from '../responses/standard-verification.response';

export interface VerifiedDocumentLog {
  documentRequest: DocumentVerificationRequest;
  documentResponse: StandardVerificationResponse;
}
