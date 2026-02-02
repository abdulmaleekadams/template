import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { FcmTokenRequest } from '@/types/requests';
import type { BaseResponse, FcmTokenResponse } from '@/types/responses';

/** registerToken */
export function useRegisterTokenUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: FcmTokenRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/push-notification/register`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['push-notification-controller'] });
    },
  });
}

/** getTokens */
export function useGetTokensUsingGET() {
  return useQuery({
    queryKey: ['push-notification-controller', 'getTokensUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<FcmTokenResponse[]>(`/dev/private/push-notification/tokens`);
      return data;
    },
  });
}

/** unregisterToken */
export function useUnregisterTokenUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: FcmTokenRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/push-notification/unregister`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['push-notification-controller'] });
    },
  });
}
