export interface WalletUpdateRequest {
  walletBalance?: number;
  walletId: string;
  walletStatus?: 'ACTIVE' | 'DELETED' | 'INACTIVE' | 'PENDING';
  walletTotalCredit?: number;
  walletTotalDebit?: number;
}
