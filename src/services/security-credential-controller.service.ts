import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { CompleteTransactionPinResetRequest, InitiateTransactionPinResetRequest, SecurityCredentialCreateRequest, SecurityCredentialDeleteRequest, SecurityCredentialValidateRequest } from '@/types/requests';
import type { BaseResponse, SecurityCredentialReadListResponse, SecurityCredentialReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST10Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SecurityCredentialCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/security-credential/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security-credential-controller'] });
    },
  });
}

/** initiateTransactionPinReset */
export function useInitiateTransactionPinResetUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: InitiateTransactionPinResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/security-credential/create/initiate-transaction-pin-reset`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security-credential-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST15Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SecurityCredentialDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/security-credential/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security-credential-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET17() {
  return useQuery({
    queryKey: ['security-credential-controller', 'readUsingGET17'],
    queryFn: async () => {
      const { data } = await api.get<SecurityCredentialReadListResponse>(`/private/security-credential/read`);
      return data;
    },
  });
}

/** readBySecurityCredentialCreatedAt */
export function useReadBySecurityCredentialCreatedAtUsingGET(params: { securityCredentialCreatedAt: string }) {
  return useQuery({
    queryKey: ['security-credential-controller', 'readBySecurityCredentialCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<SecurityCredentialReadListResponse>(`/private/security-credential/read/by-security-credential-created-at/${params.securityCredentialCreatedAt}`);
      return data;
    },
  });
}

/** readBySecurityCredentialCustomerId */
export function useReadBySecurityCredentialCustomerIdUsingGET(params: { securityCredentialCustomerId: string }) {
  return useQuery({
    queryKey: ['security-credential-controller', 'readBySecurityCredentialCustomerIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<SecurityCredentialReadListResponse>(`/private/security-credential/read/by-security-credential-customer-id/${params.securityCredentialCustomerId}`);
      return data;
    },
  });
}

/** readBySecurityCredentialId */
export function useReadBySecurityCredentialIdUsingGET(params: { securityCredentialId: number }) {
  return useQuery({
    queryKey: ['security-credential-controller', 'readBySecurityCredentialIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<SecurityCredentialReadSingleResponse>(`/private/security-credential/read/by-security-credential-id/${params.securityCredentialId}`);
      return data;
    },
  });
}

/** readBySecurityCredentialStatus */
export function useReadBySecurityCredentialStatusUsingGET(params: { securityCredentialStatus: string }) {
  return useQuery({
    queryKey: ['security-credential-controller', 'readBySecurityCredentialStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<SecurityCredentialReadListResponse>(`/private/security-credential/read/by-security-credential-status/${params.securityCredentialStatus}`);
      return data;
    },
  });
}

/** readBySecurityCredentialTransactionPin */
export function useReadBySecurityCredentialTransactionPinUsingGET(params: { securityCredentialTransactionPin: string }) {
  return useQuery({
    queryKey: ['security-credential-controller', 'readBySecurityCredentialTransactionPinUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<SecurityCredentialReadListResponse>(`/private/security-credential/read/by-security-credential-transaction-pin/${params.securityCredentialTransactionPin}`);
      return data;
    },
  });
}

/** readBySecurityCredentialUpdatedAt */
export function useReadBySecurityCredentialUpdatedAtUsingGET(params: { securityCredentialUpdatedAt: string }) {
  return useQuery({
    queryKey: ['security-credential-controller', 'readBySecurityCredentialUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<SecurityCredentialReadListResponse>(`/private/security-credential/read/by-security-credential-updated-at/${params.securityCredentialUpdatedAt}`);
      return data;
    },
  });
}

/** validate */
export function useValidateUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SecurityCredentialValidateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/security-credential/read/validate`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security-credential-controller'] });
    },
  });
}

/** completeTransactionPinReset */
export function useCompleteTransactionPinResetUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: CompleteTransactionPinResetRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/security-credential/update/complete-transaction-pin-reset`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security-credential-controller'] });
    },
  });
}
