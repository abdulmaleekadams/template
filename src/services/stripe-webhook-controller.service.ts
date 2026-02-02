import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { BaseResponse } from '@/types/responses';

/** handleWebhook */
export function useHandleWebhookUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: string }) => {
      const { data } = await api.post<BaseResponse>(`/dev/public/stripe/webhook`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stripe-webhook-controller'] });
    },
  });
}
