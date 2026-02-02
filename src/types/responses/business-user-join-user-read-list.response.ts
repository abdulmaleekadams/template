import type { BusinessUserUser } from '../models/business-user-user.model';
import type { Pagination } from '../models/pagination.model';

export interface BusinessUserJoinUserReadListResponse {
  data: BusinessUserUser[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
