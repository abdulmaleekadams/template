import type { Pagination } from '../models/pagination.model';
import type { WorkflowReadResponse } from './workflow-read.response';

export interface BaseReadListResponseWorkflowReadResponse {
  data: WorkflowReadResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
