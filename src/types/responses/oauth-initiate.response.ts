export interface OAuthInitiateResponse {
  authorizationUrl: string;
  responseCode?: string;
  responseMessage?: string;
  state: string;
}
