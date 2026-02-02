import type { DepositResponse } from './deposit.response';

export interface DepositReadSingleResponse {
  data: DepositResponse;
  responseCode: string;
  responseMessage: string;
}
