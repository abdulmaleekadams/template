export interface UserUpdateRequest {
  uid: number;
  userCountryCode?: string;
  userDob?: string;
  userEmail?: string;
  userFirstName?: string;
  userGender?: string;
  userLastName?: string;
  userMiddleName?: string;
  userPassword?: string;
  userPhoneNumber?: string;
  userStatus?: string;
}
