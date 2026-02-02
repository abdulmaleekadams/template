import type { Address } from '../models/address.model';
import type { Pagination } from '../models/pagination.model';

export interface AddressReadListResponse {
  data?: Address[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
