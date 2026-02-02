export interface WithdrawalRequest {
  amount: number;
  description?: string;
  stripeAccountId: string;
  walletId: string;
}
