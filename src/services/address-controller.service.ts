import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { AddressCreateRequest, AddressDeleteRequest, AddressUpdateRequest } from '@/types/requests';
import type { AddressReadListResponse, AddressReadSingleResponse, BaseResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: AddressCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/address/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['address-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: AddressCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/address/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['address-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: AddressDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/address/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['address-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByAddressCity */
export function useReadByAddressCityUsingGET(params: { addressCity: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressCityUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read/by-address-city/${params.addressCity}`);
      return data;
    },
  });
}

/** readByAddressCountry */
export function useReadByAddressCountryUsingGET(params: { addressCountry: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressCountryUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read/by-address-country/${params.addressCountry}`);
      return data;
    },
  });
}

/** readByAddressCreatedAt */
export function useReadByAddressCreatedAtUsingGET(params: { addressCreatedAt: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read/by-address-created-at/${params.addressCreatedAt}`);
      return data;
    },
  });
}

/** readByAddressCustomerId */
export function useReadByAddressCustomerIdUsingGET(params: { addressCustomerId: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressCustomerIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadSingleResponse>(`/private/address/read/by-address-customer-id/${params.addressCustomerId}`);
      return data;
    },
  });
}

/** readByAddressId */
export function useReadByAddressIdUsingGET(params: { addressId: number }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadSingleResponse>(`/private/address/read/by-address-id/${params.addressId}`);
      return data;
    },
  });
}

/** readByAddressLineOne */
export function useReadByAddressLineOneUsingGET(params: { addressLineOne: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressLineOneUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read/by-address-line-one/${params.addressLineOne}`);
      return data;
    },
  });
}

/** readByAddressLineTwo */
export function useReadByAddressLineTwoUsingGET(params: { addressLineTwo: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressLineTwoUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read/by-address-line-two/${params.addressLineTwo}`);
      return data;
    },
  });
}

/** readByAddressLocation */
export function useReadByAddressLocationUsingGET(params: { addressLocation: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressLocationUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read/by-address-location/${params.addressLocation}`);
      return data;
    },
  });
}

/** readByAddressState */
export function useReadByAddressStateUsingGET(params: { addressState: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressStateUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read/by-address-state/${params.addressState}`);
      return data;
    },
  });
}

/** readByAddressStatus */
export function useReadByAddressStatusUsingGET(params: { addressStatus: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read/by-address-status/${params.addressStatus}`);
      return data;
    },
  });
}

/** readByAddressStreet */
export function useReadByAddressStreetUsingGET(params: { addressStreet: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressStreetUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read/by-address-street/${params.addressStreet}`);
      return data;
    },
  });
}

/** readByAddressUpdatedAt */
export function useReadByAddressUpdatedAtUsingGET(params: { addressUpdatedAt: string }) {
  return useQuery({
    queryKey: ['address-controller', 'readByAddressUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AddressReadListResponse>(`/private/address/read/by-address-updated-at/${params.addressUpdatedAt}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: AddressUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/address/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['address-controller'] });
    },
  });
}
