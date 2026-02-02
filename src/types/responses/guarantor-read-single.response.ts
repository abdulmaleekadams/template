import type { Guarantor } from '../models/guarantor.model';

export interface GuarantorReadSingleResponse {
  data: Guarantor;
  responseCode: string;
  responseMessage: string;
}
