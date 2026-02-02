import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { DepositConfirmRequest, DepositRequest, WithdrawalRequest } from '@/types/requests';
import type { BaseResponse, DepositReadSingleResponse, PaymentStatusReadListResponse, PaymentStatusReadSingleResponse, WithdrawalReadSingleResponse } from '@/types/responses';

/** initiateDeposit */
export function useInitiateDepositUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DepositRequest }) => {
      const { data } = await api.post<DepositReadSingleResponse>(`/dev/private/payment/create/deposit/initiate`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payment-controller'] });
    },
  });
}

/** initiateWithdrawal */
export function useInitiateWithdrawalUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WithdrawalRequest }) => {
      const { data } = await api.post<WithdrawalReadSingleResponse>(`/dev/private/payment/create/withdrawal/initiate`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payment-controller'] });
    },
  });
}

/** initiateDepositCts */
export function useInitiateDepositCtsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DepositRequest }) => {
      const { data } = await api.post<DepositReadSingleResponse>(`/dev/private/payment/cts-create/deposit/initiate`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payment-controller'] });
    },
  });
}

/** initiateWithdrawalCts */
export function useInitiateWithdrawalCtsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WithdrawalRequest }) => {
      const { data } = await api.post<WithdrawalReadSingleResponse>(`/dev/private/payment/cts-create/withdrawal/initiate`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payment-controller'] });
    },
  });
}

/** getTransactionStatusCts */
export function useGetTransactionStatusCtsUsingGET(params: { transactionId: string }) {
  return useQuery({
    queryKey: ['payment-controller', 'getTransactionStatusCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<PaymentStatusReadSingleResponse>(`/dev/private/payment/cts-read/transaction/${params.transactionId}`);
      return data;
    },
  });
}

/** getUserTransactionsCts */
export function useGetUserTransactionsCtsUsingGET(params: { userId?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['payment-controller', 'getUserTransactionsCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<PaymentStatusReadListResponse>(`/dev/private/payment/cts-read/transactions`, { params: { userId: params.userId, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** confirmDepositCts */
export function useConfirmDepositCtsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DepositConfirmRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/payment/cts-update/deposit/confirm`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payment-controller'] });
    },
  });
}

/** getTransactionStatus */
export function useGetTransactionStatusUsingGET(params: { transactionId: string }) {
  return useQuery({
    queryKey: ['payment-controller', 'getTransactionStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<PaymentStatusReadSingleResponse>(`/dev/private/payment/read/transaction/${params.transactionId}`);
      return data;
    },
  });
}

/** getUserTransactions */
export function useGetUserTransactionsUsingGET(params: { userId?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['payment-controller', 'getUserTransactionsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<PaymentStatusReadListResponse>(`/dev/private/payment/read/transactions`, { params: { userId: params.userId, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** confirmDeposit */
export function useConfirmDepositUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DepositConfirmRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/payment/update/deposit/confirm`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payment-controller'] });
    },
  });
}
