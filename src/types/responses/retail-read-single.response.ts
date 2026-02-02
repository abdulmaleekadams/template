import type { Retail } from '../models/retail.model';

export interface RetailReadSingleResponse {
  data?: Retail;
  responseCode: string;
  responseMessage: string;
}
