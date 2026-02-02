import type { UserInvite } from '../models/user-invite.model';

export interface UserInviteReadSingleResponse {
  data: UserInvite;
  responseCode: string;
  responseMessage: string;
}
