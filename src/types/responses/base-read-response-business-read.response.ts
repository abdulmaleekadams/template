import type { BusinessReadResponse } from './business-read.response';

export interface BaseReadResponseBusinessReadResponse {
  data: BusinessReadResponse;
  responseCode: string;
  responseMessage: string;
}
