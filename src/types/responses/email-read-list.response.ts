import type { Email } from '../models/email.model';
import type { Pagination } from '../models/pagination.model';

export interface EmailReadListResponse {
  data: Email[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
