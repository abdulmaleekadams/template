import { useQuery } from '@tanstack/react-query';
import { api } from './api.service';
import type { BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingGET() {
  return useQuery({
    queryKey: ['health-controller', 'createUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<BaseResponse>(`/public/health/check`);
      return data;
    },
  });
}
