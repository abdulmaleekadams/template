import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { CompleteEnrollmentRequest, CompleteOAuthEnrollmentRequest, CompletePasswordResetRequest, InitiateEnrollmentRequest, InitiatePasswordResetRequest, LoginRequest, OAuthCallbackRequest, OAuthInitiateRequest, OAuthLinkRequest, SignupWithInvitationRequest } from '@/types/requests';
import type { BaseResponse, InvitationValidationResponse, LoginResponse, OAuthInitiateResponse } from '@/types/responses';

/** completeEnrollment */
export function useCompleteEnrollmentUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CompleteEnrollmentRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/public/authentication/complete-enrollment`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** completePasswordReset */
export function useCompletePasswordResetUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CompletePasswordResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/public/authentication/complete-password-reset`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** initiateEnrollment */
export function useInitiateEnrollmentUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: InitiateEnrollmentRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/public/authentication/initiate-enrollment`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** initiatePasswordReset */
export function useInitiatePasswordResetUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: InitiatePasswordResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/public/authentication/initiate-password-reset`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** acceptInvitation */
export function useAcceptInvitationUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { token: string }) => {
      const { data } = await api.post<BaseResponse>(`/dev/public/authentication/invitation/${params.token}/accept`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** validateInvitation */
export function useValidateInvitationUsingGET(params: { token: string }) {
  return useQuery({
    queryKey: ['authentication-controller', 'validateInvitationUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<InvitationValidationResponse>(`/dev/public/authentication/invitation/${params.token}/validate`);
      return data;
    },
  });
}

/** login */
export function useLoginUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LoginRequest }) => {
      const { data } = await api.post<LoginResponse>(`/dev/public/authentication/login`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** completeOAuthEnrollment */
export function useCompleteOAuthEnrollmentUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CompleteOAuthEnrollmentRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/public/authentication/oauth/complete-enrollment`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** handleOAuthCallback */
export function useHandleOAuthCallbackUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { provider: string; body: OAuthCallbackRequest }) => {
      const { data } = await api.post<LoginResponse>(`/dev/public/authentication/oauth/${params.provider}/callback`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** initiateOAuth */
export function useInitiateOAuthUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { provider: string; body: OAuthInitiateRequest }) => {
      const { data } = await api.post<OAuthInitiateResponse>(`/dev/public/authentication/oauth/${params.provider}/initiate`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** linkOAuthProvider */
export function useLinkOAuthProviderUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { provider: string; body: OAuthLinkRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/public/authentication/oauth/${params.provider}/link`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** unlinkOAuthProvider */
export function useUnlinkOAuthProviderUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { provider: string }) => {
      const { data } = await api.delete<BaseResponse>(`/dev/public/authentication/oauth/${params.provider}/unlink`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** loadAppConfig */
export function useLoadAppConfigUsingGET() {
  return useQuery({
    queryKey: ['authentication-controller', 'loadAppConfigUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<BaseResponse>(`/dev/public/authentication/read/load-config`);
      return data;
    },
  });
}

/** userDetails */
export function useUserDetailsUsingGET() {
  return useQuery({
    queryKey: ['authentication-controller', 'userDetailsUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<LoginResponse>(`/dev/public/authentication/read/user-details`);
      return data;
    },
  });
}

/** resendOtp */
export function useResendOtpUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: InitiatePasswordResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/public/authentication/resend-otp`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}

/** signupWithInvitation */
export function useSignupWithInvitationUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SignupWithInvitationRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/public/authentication/signup/with-invitation`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authentication-controller'] });
    },
  });
}
