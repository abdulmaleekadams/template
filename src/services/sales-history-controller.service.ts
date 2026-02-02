import { useQuery } from '@tanstack/react-query';
import { api } from './api.service';
import type { BasePaginatedResponseSalesHistoryResponse } from '@/types/responses';

/** getAggregatedSalesHistory */
export function useGetAggregatedSalesHistoryUsingGET(params: { startDate?: string; endDate?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['sales-history-controller', 'getAggregatedSalesHistoryUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BasePaginatedResponseSalesHistoryResponse>(`/dev/private/sales-history/admin/sales`, { params: { startDate: params.startDate, endDate: params.endDate, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getStoreSalesHistory */
export function useGetStoreSalesHistoryUsingGET(params: { storeId: string; startDate?: string; endDate?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['sales-history-controller', 'getStoreSalesHistoryUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BasePaginatedResponseSalesHistoryResponse>(`/dev/private/sales-history/store/${params.storeId}`, { params: { startDate: params.startDate, endDate: params.endDate, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}
