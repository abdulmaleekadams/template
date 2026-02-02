import { useQuery } from '@tanstack/react-query';
import { api } from './api.service';
import type { BaseDataResponse } from '@/types/responses';

/** execute */
export function useExecuteUsingGET() {
  return useQuery({
    queryKey: ['migration-controller', 'executeUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<BaseDataResponse>(`/private/migration/execute`);
      return data;
    },
  });
}
