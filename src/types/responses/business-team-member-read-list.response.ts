import type { BusinessTeamMemberResponse } from './business-team-member.response';
import type { Pagination } from '../models/pagination.model';

export interface BusinessTeamMemberReadListResponse {
  data: BusinessTeamMemberResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
