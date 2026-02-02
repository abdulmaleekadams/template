export interface WalletResponse {
  walletBalance: number;
  walletCreatedAt?: string;
  walletId?: string;
  walletStatus?: 'ACTIVE' | 'DELETED' | 'INACTIVE' | 'PENDING';
  walletTotalCredit: number;
  walletTotalDebit: number;
  walletType?: 'BUSINESS' | 'USER';
  walletUpdatedAt?: string;
}
