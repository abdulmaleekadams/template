import type { RetailReadResponse } from './retail-read.response';

export interface BaseReadResponseRetailReadResponse {
  data: RetailReadResponse;
  responseCode: string;
  responseMessage: string;
}
