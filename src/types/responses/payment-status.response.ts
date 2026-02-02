export interface PaymentStatusResponse {
  amount?: number;
  createdAt?: string;
  description?: string;
  fee?: number;
  netAmount?: number;
  status?: 'CANCELLED' | 'COMPLETED' | 'FAILED' | 'PENDING' | 'PROCESSING';
  stripePaymentIntentId?: string;
  stripeTransferId?: string;
  transactionId?: string;
  updatedAt?: string;
}
