import type { CampaignCategoryResponse } from './campaign-category.response';
import type { Pagination } from '../models/pagination.model';

export interface CampaignCategoryReadListResponse {
  data: CampaignCategoryResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
