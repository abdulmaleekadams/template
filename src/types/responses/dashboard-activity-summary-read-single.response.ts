import type { DashboardActivitySummaryResponse } from './dashboard-activity-summary.response';

export interface DashboardActivitySummaryReadSingleResponse {
  data: DashboardActivitySummaryResponse;
  responseCode: string;
  responseMessage: string;
}
