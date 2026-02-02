import type { SecurityCredential } from '../models/security-credential.model';

export interface SecurityCredentialReadListResponse {
  data: SecurityCredential[];
  responseCode: string;
  responseMessage: string;
}
