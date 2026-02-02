import type { WorkflowItemReadResponse } from './workflow-item-read.response';

export interface BaseReadResponseWorkflowItemReadResponse {
  data: WorkflowItemReadResponse;
  responseCode: string;
  responseMessage: string;
}
