import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { CompleteEmailVerificationRequest, EmailCreateRequest } from '@/types/requests';
import type { BaseResponse, EmailReadListResponse, EmailReadSingleResponse } from '@/types/responses';

/** completeVerification */
export function useCompleteVerificationUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CompleteEmailVerificationRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/email/complete-verification`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['email-controller'] });
    },
  });
}

/** initiateVerification */
export function useInitiateVerificationUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: EmailCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/public/email/initiate-verification`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['email-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET9(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['email-controller', 'readUsingGET9', params],
    queryFn: async () => {
      const { data } = await api.get<EmailReadListResponse>(`/public/email/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByEmailId */
export function useReadByEmailIdUsingGET(params: { emailId: number }) {
  return useQuery({
    queryKey: ['email-controller', 'readByEmailIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<EmailReadSingleResponse>(`/public/email/read/by-email-id/${params.emailId}`);
      return data;
    },
  });
}

/** readByEmailName */
export function useReadByEmailNameUsingGET(params: { emailValue: string }) {
  return useQuery({
    queryKey: ['email-controller', 'readByEmailNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<EmailReadSingleResponse>(`/public/email/read/by-email-value/${params.emailValue}`);
      return data;
    },
  });
}
