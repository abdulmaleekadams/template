import type { DashboardResponse } from './dashboard.response';

export interface DashboardOverviewResponse {
  responseCode: string;
  responseData: DashboardResponse;
  responseMessage: string;
}
