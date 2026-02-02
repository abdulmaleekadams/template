import type { BusinessBatchRecord } from '../models/business-batch-record.model';

export interface BusinessBatchRecordSingleResponse {
  data?: BusinessBatchRecord;
  responseCode: string;
  responseMessage: string;
}
