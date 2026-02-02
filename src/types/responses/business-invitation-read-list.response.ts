import type { BusinessInvitationResponse } from './business-invitation.response';
import type { Pagination } from '../models/pagination.model';

export interface BusinessInvitationReadListResponse {
  data: BusinessInvitationResponse[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
