import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { ChangePasswordRequest, CompleteEnrollmentRequest, CompletePasswordResetRequest, InitiateBusinessEnrollmentRequest, InitiatePasswordResetRequest, LoginRequest } from '@/types/requests';
import type { BaseCreateResponse, BaseResponse, InitiateEnrollmentResponse, LoginResponse } from '@/types/responses';

/** changePassword */
export function useChangePasswordUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ChangePasswordRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/business-authentication/change-password`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-authentication-controller'] });
    },
  });
}

/** completeEnrollment */
export function useCompleteEnrollmentUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CompleteEnrollmentRequest }) => {
      const { data } = await api.post<BaseCreateResponse>(`/public/business-authentication/complete-enrollment`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-authentication-controller'] });
    },
  });
}

/** completePasswordReset */
export function useCompletePasswordResetUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CompletePasswordResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/business-authentication/complete-password-reset`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-authentication-controller'] });
    },
  });
}

/** initiateEnrollment */
export function useInitiateEnrollmentUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: InitiateBusinessEnrollmentRequest }) => {
      const { data } = await api.post<InitiateEnrollmentResponse>(`/public/business-authentication/initiate-enrollment`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-authentication-controller'] });
    },
  });
}

/** initiatePasswordReset */
export function useInitiatePasswordResetUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: InitiatePasswordResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/business-authentication/initiate-password-reset`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-authentication-controller'] });
    },
  });
}

/** login */
export function useLoginUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LoginRequest }) => {
      const { data } = await api.post<LoginResponse>(`/public/business-authentication/login`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-authentication-controller'] });
    },
  });
}

/** resendOtp */
export function useResendOtpUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: InitiatePasswordResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/business-authentication/resend-otp`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-authentication-controller'] });
    },
  });
}

/** userDetails */
export function useUserDetailsUsingGET() {
  return useQuery({
    queryKey: ['business-authentication-controller', 'userDetailsUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<LoginResponse>(`/public/business-authentication/user-details`);
      return data;
    },
  });
}
