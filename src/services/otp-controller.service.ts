import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { OtpCreateRequest, OtpDeleteRequest, OtpUpdateRequest } from '@/types/requests';
import type { BaseResponse, OtpReadListResponse, OtpReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST9Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: OtpCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/otp/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['otp-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST8Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: OtpCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/otp/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['otp-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST12Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: OtpDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/otp/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['otp-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET14() {
  return useQuery({
    queryKey: ['otp-controller', 'readUsingGET14'],
    queryFn: async () => {
      const { data } = await api.get<OtpReadListResponse>(`/private/otp/read`);
      return data;
    },
  });
}

/** readByOtpCreatedAt */
export function useReadByOtpCreatedAtUsingGET(params: { otpCreatedAt: string }) {
  return useQuery({
    queryKey: ['otp-controller', 'readByOtpCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<OtpReadListResponse>(`/private/otp/read/by-otp-created-at/${params.otpCreatedAt}`);
      return data;
    },
  });
}

/** readByOtpCustomerId */
export function useReadByOtpCustomerIdUsingGET(params: { otpCustomerId: string }) {
  return useQuery({
    queryKey: ['otp-controller', 'readByOtpCustomerIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<OtpReadListResponse>(`/private/otp/read/by-otp-customer-id/${params.otpCustomerId}`);
      return data;
    },
  });
}

/** readByOtpId */
export function useReadByOtpIdUsingGET(params: { otpId: number }) {
  return useQuery({
    queryKey: ['otp-controller', 'readByOtpIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<OtpReadSingleResponse>(`/private/otp/read/by-otp-id/${params.otpId}`);
      return data;
    },
  });
}

/** readByOtpOtp */
export function useReadByOtpOtpUsingGET(params: { otpOtp: string }) {
  return useQuery({
    queryKey: ['otp-controller', 'readByOtpOtpUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<OtpReadListResponse>(`/private/otp/read/by-otp-otp/${params.otpOtp}`);
      return data;
    },
  });
}

/** readByOtpStatus */
export function useReadByOtpStatusUsingGET(params: { otpStatus: string }) {
  return useQuery({
    queryKey: ['otp-controller', 'readByOtpStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<OtpReadListResponse>(`/private/otp/read/by-otp-status/${params.otpStatus}`);
      return data;
    },
  });
}

/** readByOtpUpdatedAt */
export function useReadByOtpUpdatedAtUsingGET(params: { otpUpdatedAt: string }) {
  return useQuery({
    queryKey: ['otp-controller', 'readByOtpUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<OtpReadListResponse>(`/private/otp/read/by-otp-updated-at/${params.otpUpdatedAt}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST11Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: OtpUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/otp/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['otp-controller'] });
    },
  });
}
