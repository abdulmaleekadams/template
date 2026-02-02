export interface AccountMsLoginResponse {
  accountId: number;
  privileges: string[];
  responseCode?: string;
  responseMessage?: string;
  token?: string;
  userBusinessId?: string;
  userEmail?: string;
  userFullName?: string;
  userId?: string;
  userPhoneNumber?: string;
  userRoleId?: number;
  userStatus?: string;
  userType?: string;
}
