import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { CustomerBatchCreateRequest, CustomerBatchUpdateRequest } from '@/types/requests';
import type { BaseResponse, CustomerBatchCreatResponse, CustomerBatchListResponse } from '@/types/responses';

/** createBatch */
export function useCreateBatchUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CustomerBatchCreateRequest }) => {
      const { data } = await api.post<CustomerBatchCreatResponse>(`/private/customer/create/batch`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customer-controller'] });
    },
  });
}

/** deleteBatch */
export function useDeleteBatchUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { id: number }) => {
      const { data } = await api.post<BaseResponse>(`/private/customer/delete/batch/${params.id}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customer-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET5(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['customer-controller', 'readUsingGET5', params],
    queryFn: async () => {
      const { data } = await api.get<CustomerBatchListResponse>(`/private/customer/read/batch`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** updateBatch */
export function useUpdateBatchUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CustomerBatchUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/customer/update/batch/${params.id}`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customer-controller'] });
    },
  });
}
