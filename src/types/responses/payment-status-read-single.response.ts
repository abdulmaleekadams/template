import type { PaymentStatusResponse } from './payment-status.response';

export interface PaymentStatusReadSingleResponse {
  data: PaymentStatusResponse;
  responseCode: string;
  responseMessage: string;
}
