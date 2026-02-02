import type { Pagination } from '../models/pagination.model';
import type { SuspiciousImpressionData } from '../models/suspicious-impression-data.model';

export interface SuspiciousImpressionsReadListResponse {
  data: SuspiciousImpressionData[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
