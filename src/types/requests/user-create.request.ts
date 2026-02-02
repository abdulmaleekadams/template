export interface UserCreateRequest {
  userBusinessId?: number;
  userCountryCode?: string;
  userDob: string;
  userEmail?: string;
  userFirstName?: string;
  userGender?: string;
  userLastName?: string;
  userMiddleName?: string;
  userPassword?: string;
  userPhoneNumber?: string;
}
