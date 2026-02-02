export interface DepositResponse {
  amount: number;
  clientSecret: string;
  fee: number;
  netAmount: number;
  transactionId: string;
}
