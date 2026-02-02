import type { CampaignResponse } from './campaign.response';
import type { Pagination } from '../models/pagination.model';

export interface CampaignReadListResponse {
  data: CampaignResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
