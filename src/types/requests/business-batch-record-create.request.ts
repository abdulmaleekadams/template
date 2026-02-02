import type { BusinessBatchRecord0 } from '../models/business-batch-record0.model';

export interface BusinessBatchRecordCreateRequest {
  businessBatchRecords: BusinessBatchRecord0[];
  businessCustomerBatchReference?: string;
}
