import type { StandardVerificationResponse } from './standard-verification.response';

export interface BaseReadResponseStandardVerificationResponse {
  data: StandardVerificationResponse;
  responseCode: string;
  responseMessage: string;
}
