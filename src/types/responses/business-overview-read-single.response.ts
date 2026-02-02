import type { BusinessOverviewResponse } from './business-overview.response';

export interface BusinessOverviewReadSingleResponse {
  data: BusinessOverviewResponse;
  responseCode: string;
  responseMessage: string;
}
