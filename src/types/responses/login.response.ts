import type { Account } from '../models/account.model';

export interface LoginResponse {
  accountId: number;
  accounts: Account[];
  address?: string;
  businessIds: string[];
  deviceToken?: string;
  hasTransactionPin?: boolean;
  privileges: string[];
  responseCode?: string;
  responseMessage?: string;
  token?: string;
  userCountryCode?: string;
  userDob?: string;
  userEmail?: string;
  userFirstName?: string;
  userGender?: string;
  userId?: string;
  userLastName?: string;
  userPhoneNumber?: string;
  userRoleId?: number;
  userStatus?: string;
  userTierId?: number;
  userType?: string;
}
