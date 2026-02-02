import type { BusinessUser } from '../models/business-user.model';
import type { Pagination } from '../models/pagination.model';

export interface BusinessUserReadListResponse {
  data: BusinessUser[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
