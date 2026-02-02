import type { Otp } from '../models/otp.model';

export interface OtpReadSingleResponse {
  data: Otp;
  responseCode: string;
  responseMessage: string;
}
