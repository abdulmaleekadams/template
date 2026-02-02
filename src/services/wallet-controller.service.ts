import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { WalletCreateRequest, WalletCreditRequest, WalletDebitRequest, WalletUpdateRequest } from '@/types/requests';
import type { BaseResponse, WalletReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST19Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WalletCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/wallet/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST19Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WalletCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/wallet/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet-controller'] });
    },
  });
}

/** credit */
export function useCreditUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WalletCreditRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/wallet/credit`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet-controller'] });
    },
  });
}

/** findByBusinessIdCts */
export function useFindByBusinessIdCtsUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['wallet-controller', 'findByBusinessIdCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WalletReadSingleResponse>(`/dev/private/wallet/cts-read/business/${params.businessId}`);
      return data;
    },
  });
}

/** getByUserIdCts */
export function useGetByUserIdCtsUsingGET(params: { userId?: string }) {
  return useQuery({
    queryKey: ['wallet-controller', 'getByUserIdCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WalletReadSingleResponse>(`/dev/private/wallet/cts-read/user`, { params: { userId: params.userId } });
      return data;
    },
  });
}

/** getByIdCts */
export function useGetByIdCtsUsingGET3(params: { walletId: string }) {
  return useQuery({
    queryKey: ['wallet-controller', 'getByIdCtsUsingGET3', params],
    queryFn: async () => {
      const { data } = await api.get<WalletReadSingleResponse>(`/dev/private/wallet/cts-read/${params.walletId}`);
      return data;
    },
  });
}

/** debit */
export function useDebitUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WalletDebitRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/wallet/debit`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE20Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/wallet/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet-controller'] });
    },
  });
}

/** findByBusinessId */
export function useFindByBusinessIdUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['wallet-controller', 'findByBusinessIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WalletReadSingleResponse>(`/dev/private/wallet/read/business/${params.businessId}`);
      return data;
    },
  });
}

/** getByUserId */
export function useGetByUserIdUsingGET(params: { userId?: string }) {
  return useQuery({
    queryKey: ['wallet-controller', 'getByUserIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WalletReadSingleResponse>(`/dev/private/wallet/read/user`, { params: { userId: params.userId } });
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPUT20Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WalletUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/wallet/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wallet-controller'] });
    },
  });
}

/** getById */
export function useGetByIdUsingGET2(params: { walletId: string }) {
  return useQuery({
    queryKey: ['wallet-controller', 'getByIdUsingGET2', params],
    queryFn: async () => {
      const { data } = await api.get<WalletReadSingleResponse>(`/dev/private/wallet/${params.walletId}`);
      return data;
    },
  });
}
