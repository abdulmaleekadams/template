import type { EarningWithDetailsResponse } from './earning-with-details.response';

export interface EarningsByDateRangeResponse {
  earnings: EarningWithDetailsResponse[];
  earningsByDate: Record<string, EarningWithDetailsResponse[]>;
  endDate: string;
  startDate: string;
  totalEarnings: number;
}
