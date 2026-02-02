import type { Pagination } from '../models/pagination.model';
import type { Phone } from '../models/phone.model';

export interface PhoneReadListResponse {
  data: Phone[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
