import type { Email } from '../models/email.model';

export interface EmailReadSingleResponse {
  data: Email;
  responseCode: string;
  responseMessage: string;
}
