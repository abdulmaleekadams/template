export interface InitiateEnrollmentRequest {
  userCountryCode?: string;
  userEmail?: string;
  userFirstName?: string;
  userLastName?: string;
  userPassword?: string;
  userPhoneNumber?: string;
  userProfileImageUrl?: string;
  userProfileStatus?: 'ACTIVE' | 'DEACTIVATED' | 'DELETED' | 'NEW' | 'PENDING' | 'SUSPENDED';
  userStatus?: string;
  userWalletId?: number;
}
