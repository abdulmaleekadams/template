export interface OAuthCallbackRequest {
  code?: string;
  fcmToken?: string;
  provider?: string;
  redirectUri?: string;
  state?: string;
}
