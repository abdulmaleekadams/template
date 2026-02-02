export interface WithdrawalResponse {
  amount: number;
  estimatedCompletionDate?: string;
  fee: number;
  netAmount: number;
  transactionId: string;
}
