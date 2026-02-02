import { useQuery } from '@tanstack/react-query';
import { api } from './api.service';
import type { BranchReadListResponse } from '@/types/responses';

/** read */
export function useReadUsingGET3(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; startDate?: string }) {
  return useQuery({
    queryKey: ['cba-controller', 'readUsingGET3', params],
    queryFn: async () => {
      const { data } = await api.get<BranchReadListResponse>(`/private/cba/read/branch`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, startDate: params.startDate } });
      return data;
    },
  });
}
