import type { Pagination } from '../models/pagination.model';
import type { Tier } from '../models/tier.model';

export interface TierReadListResponse {
  data: Tier[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
