import type { Pagination } from '../models/pagination.model';
import type { SocialMediaAccountResponse } from './social-media-account.response';

export interface SocialMediaAccountReadListResponse {
  data: SocialMediaAccountResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
