export interface UserResponse {
  userCountryCode?: string;
  userCreatedAt?: string;
  userEmail?: string;
  userFirstName?: string;
  userId?: string;
  userLastName?: string;
  userPhoneNumber?: string;
  userProfileImageUrl?: string;
  userProfileStatus?: 'ACTIVE' | 'DEACTIVATED' | 'DELETED' | 'NEW' | 'PENDING' | 'SUSPENDED';
  userStatus?: string;
  userUpdatedAt?: string;
  userWalletId?: string;
}
