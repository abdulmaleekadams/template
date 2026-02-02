import type { Pagination } from '../models/pagination.model';
import type { UserInvite } from '../models/user-invite.model';

export interface UserInviteReadListResponse {
  data: UserInvite[];
  pagination?: Pagination;
  responseCode: string;
  responseMessage: string;
}
