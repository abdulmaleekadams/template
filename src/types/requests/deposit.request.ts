export interface DepositRequest {
  amount: number;
  description?: string;
  paymentMethodId?: string;
  walletId: string;
}
