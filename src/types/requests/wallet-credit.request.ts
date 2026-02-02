export interface WalletCreditRequest {
  amount: number;
  description?: string;
  reference?: string;
  walletId: string;
}
