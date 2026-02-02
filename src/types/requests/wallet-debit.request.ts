export interface WalletDebitRequest {
  allowNegativeBalance?: boolean;
  amount: number;
  description?: string;
  reference?: string;
  walletId: string;
}
