import type { CampaignRelatedResponse } from './campaign-related.response';
import type { Pagination } from '../models/pagination.model';

export interface CampaignRelatedReadListResponse {
  data: CampaignRelatedResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
