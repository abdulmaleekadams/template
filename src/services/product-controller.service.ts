import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { ProductCreateRequest, ProductUpdateRequest } from '@/types/requests';
import type { BasePaginatedResponseProductCustomerResponse, BasePaginatedResponseProductMerchantResponse, BaseResponse, ProductCustomerDetailReadSingleResponse, ProductMerchantDetailReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST13Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ProductCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/product/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST13Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ProductCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/product/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE13Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/product/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-controller'] });
    },
  });
}

/** getCustomerList */
export function useGetCustomerListUsingGET(params: { storeId?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['product-controller', 'getCustomerListUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BasePaginatedResponseProductCustomerResponse>(`/dev/private/product/read/customer/list`, { params: { storeId: params.storeId, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getCustomerDetails */
export function useGetCustomerDetailsUsingGET(params: { productId: string }) {
  return useQuery({
    queryKey: ['product-controller', 'getCustomerDetailsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ProductCustomerDetailReadSingleResponse>(`/dev/private/product/read/customer/${params.productId}`);
      return data;
    },
  });
}

/** getMerchantList */
export function useGetMerchantListUsingGET(params: { storeId: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['product-controller', 'getMerchantListUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BasePaginatedResponseProductMerchantResponse>(`/dev/private/product/read/merchant/list`, { params: { storeId: params.storeId, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getMerchantDetails */
export function useGetMerchantDetailsUsingGET(params: { productId: string; storeId: string }) {
  return useQuery({
    queryKey: ['product-controller', 'getMerchantDetailsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<ProductMerchantDetailReadSingleResponse>(`/dev/private/product/read/merchant/${params.productId}`, { params: { storeId: params.storeId } });
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPUT13Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ProductUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/product/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-controller'] });
    },
  });
}
