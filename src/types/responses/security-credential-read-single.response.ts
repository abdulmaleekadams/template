import type { SecurityCredential } from '../models/security-credential.model';

export interface SecurityCredentialReadSingleResponse {
  data: SecurityCredential;
  responseCode: string;
  responseMessage: string;
}
