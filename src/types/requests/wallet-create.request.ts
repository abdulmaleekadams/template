export interface WalletCreateRequest {
  walletBalance?: number;
  walletCreatedAt?: string;
  walletStatus?: 'ACTIVE' | 'DELETED' | 'INACTIVE' | 'PENDING';
  walletTotalCredit?: number;
  walletTotalDebit?: number;
  walletUpdatedAt?: string;
}
