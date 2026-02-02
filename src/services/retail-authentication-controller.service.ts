import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { ChangePasswordRequest, CompletePasswordResetRequest, InitiatePasswordResetRequest, LoginRequest, ReadByPhoneNumberAndPinRequest, RetailCreateRequest } from '@/types/requests';
import type { BaseCreateResponse, BaseResponse, LoginResponse } from '@/types/responses';

/** changePassword */
export function useChangePasswordUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ChangePasswordRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/retail-authentication/change-password`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-authentication-controller'] });
    },
  });
}

/** completePasswordReset */
export function useCompletePasswordResetUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CompletePasswordResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/retail-authentication/complete-password-reset`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-authentication-controller'] });
    },
  });
}

/** initiateEnrollment */
export function useInitiateEnrollmentUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RetailCreateRequest }) => {
      const { data } = await api.post<BaseCreateResponse>(`/public/retail-authentication/enrollment`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-authentication-controller'] });
    },
  });
}

/** initiatePasswordReset */
export function useInitiatePasswordResetUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: InitiatePasswordResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/retail-authentication/initiate-password-reset`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-authentication-controller'] });
    },
  });
}

/** login */
export function useLoginUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LoginRequest }) => {
      const { data } = await api.post<LoginResponse>(`/public/retail-authentication/login`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-authentication-controller'] });
    },
  });
}

/** loginByPhoneNumberAndPin */
export function useLoginByPhoneNumberAndPinUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ReadByPhoneNumberAndPinRequest }) => {
      const { data } = await api.post<LoginResponse>(`/public/retail-authentication/login-by-phone-number-and-pin`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-authentication-controller'] });
    },
  });
}

/** logout */
export function useLogoutUsingGET() {
  return useQuery({
    queryKey: ['retail-authentication-controller', 'logoutUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<BaseResponse>(`/public/retail-authentication/logout`);
      return data;
    },
  });
}

/** resendOtp */
export function useResendOtpUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: InitiatePasswordResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/retail-authentication/resend-otp`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-authentication-controller'] });
    },
  });
}

/** userDetails */
export function useUserDetailsUsingGET1() {
  return useQuery({
    queryKey: ['retail-authentication-controller', 'userDetailsUsingGET1'],
    queryFn: async () => {
      const { data } = await api.get<LoginResponse>(`/public/retail-authentication/user-details`);
      return data;
    },
  });
}
