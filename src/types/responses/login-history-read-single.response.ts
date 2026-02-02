import type { LoginHistory } from '../models/login-history.model';

export interface LoginHistoryReadSingleResponse {
  data: LoginHistory;
  responseCode: string;
  responseMessage: string;
}
