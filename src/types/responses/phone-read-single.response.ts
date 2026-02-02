import type { Phone } from '../models/phone.model';

export interface PhoneReadSingleResponse {
  data: Phone;
  responseCode: string;
  responseMessage: string;
}
