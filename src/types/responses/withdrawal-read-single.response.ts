import type { WithdrawalResponse } from './withdrawal.response';

export interface WithdrawalReadSingleResponse {
  data: WithdrawalResponse;
  responseCode: string;
  responseMessage: string;
}
