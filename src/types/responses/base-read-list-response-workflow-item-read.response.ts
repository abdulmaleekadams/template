import type { Pagination } from '../models/pagination.model';
import type { WorkflowItemReadResponse } from './workflow-item-read.response';

export interface BaseReadListResponseWorkflowItemReadResponse {
  data: WorkflowItemReadResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
