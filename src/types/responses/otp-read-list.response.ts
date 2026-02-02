import type { Otp } from '../models/otp.model';

export interface OtpReadListResponse {
  data: Otp[];
  responseCode: string;
  responseMessage: string;
}
