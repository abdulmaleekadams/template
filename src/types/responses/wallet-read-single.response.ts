import type { WalletResponse } from './wallet.response';

export interface WalletReadSingleResponse {
  data: WalletResponse;
  responseCode: string;
  responseMessage: string;
}
