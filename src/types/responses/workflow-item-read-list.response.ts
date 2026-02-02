import type { Pagination } from '../models/pagination.model';
import type { WorkflowItem } from '../models/workflow-item.model';

export interface WorkflowItemReadListResponse {
  data: WorkflowItem[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
