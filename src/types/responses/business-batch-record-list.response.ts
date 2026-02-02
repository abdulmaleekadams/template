import type { BusinessBatchRecord } from '../models/business-batch-record.model';
import type { Pagination } from '../models/pagination.model';

export interface BusinessBatchRecordListResponse {
  data: BusinessBatchRecord[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
