import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { ApiKeyCreateRequest, ApiKeyDeleteRequest } from '@/types/requests';
import type { ApiKeyCliCreateResponse, ApiKeyReadListResponse, BaseResponse } from '@/types/responses';

/** createCli */
export function useCreateCliUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ApiKeyCreateRequest }) => {
      const { data } = await api.post<ApiKeyCliCreateResponse>(`/private/api-key/create/cli`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['api-key-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ApiKeyDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/api-key/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['api-key-controller'] });
    },
  });
}

/** readByCLICredentialCustomerId */
export function useReadByCLICredentialCustomerIdUsingGET(params: { customerId: string }) {
  return useQuery({
    queryKey: ['api-key-controller', 'readByCLICredentialCustomerIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ApiKeyReadListResponse>(`/private/api-key/read/by-customer-id/${params.customerId}`);
      return data;
    },
  });
}

/** readAccessKey */
export function useReadAccessKeyUsingGET(params: { accessKey: string }) {
  return useQuery({
    queryKey: ['api-key-controller', 'readAccessKeyUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseResponse>(`/public/api-key/read/access-key/${params.accessKey}`);
      return data;
    },
  });
}
