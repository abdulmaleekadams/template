import type { Branch } from '../models/branch.model';

export interface BranchReadListResponse {
  data?: Branch[];
  responseCode: string;
  responseMessage: string;
  totalActive?: number;
  totalCount?: number;
  totalInactive?: number;
}
