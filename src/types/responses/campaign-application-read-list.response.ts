import type { CampaignApplicationResponse } from './campaign-application.response';
import type { Pagination } from '../models/pagination.model';

export interface CampaignApplicationReadListResponse {
  data: CampaignApplicationResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
