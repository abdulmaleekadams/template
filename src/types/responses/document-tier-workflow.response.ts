import type { Data } from '../models/data.model';

export interface DocumentTierWorkflowResponse {
  data: Data[];
  responseCode: string;
  responseMessage: string;
}
