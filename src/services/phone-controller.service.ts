import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { CompletePhoneVerificationRequest, PhoneCreateRequest } from '@/types/requests';
import type { BaseResponse, PhoneReadListResponse, PhoneReadSingleResponse } from '@/types/responses';

/** completeVerification */
export function useCompleteVerificationUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CompletePhoneVerificationRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/phone/complete-verification`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['phone-controller'] });
    },
  });
}

/** initiateVerification */
export function useInitiateVerificationUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: PhoneCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/phone/initiate-verification`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['phone-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET15(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['phone-controller', 'readUsingGET15', params],
    queryFn: async () => {
      const { data } = await api.get<PhoneReadListResponse>(`/public/phone/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByPhoneId */
export function useReadByPhoneIdUsingGET(params: { phoneId: number }) {
  return useQuery({
    queryKey: ['phone-controller', 'readByPhoneIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<PhoneReadSingleResponse>(`/public/phone/read/by-phone-id/${params.phoneId}`);
      return data;
    },
  });
}
