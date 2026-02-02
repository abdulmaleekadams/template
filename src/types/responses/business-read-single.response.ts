import type { BusinessResponse } from './business.response';

export interface BusinessReadSingleResponse {
  data: BusinessResponse;
  responseCode: string;
  responseMessage: string;
}
