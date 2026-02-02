import type { WorkflowReadResponse } from './workflow-read.response';

export interface BaseReadResponseWorkflowReadResponse {
  data: WorkflowReadResponse;
  responseCode: string;
  responseMessage: string;
}
