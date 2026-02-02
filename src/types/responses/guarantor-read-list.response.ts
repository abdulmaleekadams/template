import type { Guarantor } from '../models/guarantor.model';

export interface GuarantorReadListResponse {
  data: Guarantor[];
  responseCode: string;
  responseMessage: string;
}
