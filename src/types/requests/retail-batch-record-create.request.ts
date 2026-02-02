import type { RetailBatchRecord0 } from '../models/retail-batch-record0.model';

export interface RetailBatchRecordCreateRequest {
  retailBatchRecords: RetailBatchRecord0[];
  retailCustomerBatchReference?: string;
}
