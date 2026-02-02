import type { Pagination } from '../models/pagination.model';
import type { Workflow } from '../models/workflow.model';

export interface WorkflowReadListResponse {
  data: Workflow[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
