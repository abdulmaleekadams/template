import type { Pagination } from '../models/pagination.model';
import type { User } from '../models/user.model';

export interface UserReadListResponse {
  data: User[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
