import type { RetailBatchRecord } from '../models/retail-batch-record.model';

export interface RetailBatchRecordSingleResponse {
  data?: RetailBatchRecord;
  responseCode: string;
  responseMessage: string;
}
