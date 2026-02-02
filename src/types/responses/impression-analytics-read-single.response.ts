import type { ImpressionAnalyticsResponse } from './impression-analytics.response';

export interface ImpressionAnalyticsReadSingleResponse {
  data: ImpressionAnalyticsResponse;
  responseCode: string;
  responseMessage: string;
}
