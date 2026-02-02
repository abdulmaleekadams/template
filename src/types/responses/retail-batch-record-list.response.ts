import type { Pagination } from '../models/pagination.model';
import type { RetailBatchRecord } from '../models/retail-batch-record.model';

export interface RetailBatchRecordListResponse {
  data: RetailBatchRecord[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
