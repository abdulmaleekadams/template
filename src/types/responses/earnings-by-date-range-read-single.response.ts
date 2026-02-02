import type { EarningsByDateRangeResponse } from './earnings-by-date-range.response';

export interface EarningsByDateRangeReadSingleResponse {
  data: EarningsByDateRangeResponse;
  responseCode: string;
  responseMessage: string;
}
