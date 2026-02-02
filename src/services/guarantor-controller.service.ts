import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { GuarantorCreateRequest, GuarantorDeleteRequest, GuarantorUpdateRequest } from '@/types/requests';
import type { BaseResponse, GuarantorReadListResponse, GuarantorReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST5Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: GuarantorCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/guarantor/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guarantor-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST8Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: GuarantorDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/guarantor/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guarantor-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET10() {
  return useQuery({
    queryKey: ['guarantor-controller', 'readUsingGET10'],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadListResponse>(`/private/guarantor/read`);
      return data;
    },
  });
}

/** readByGrtId */
export function useReadByGrtIdUsingGET(params: { grtId: number }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGrtIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadSingleResponse>(`/private/guarantor/read/by-grt-id/${params.grtId}`);
      return data;
    },
  });
}

/** readByGuarantorCreatedAt */
export function useReadByGuarantorCreatedAtUsingGET(params: { guarantorCreatedAt: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadListResponse>(`/private/guarantor/read/by-guarantor-created-at/${params.guarantorCreatedAt}`);
      return data;
    },
  });
}

/** readByGuarantorDob */
export function useReadByGuarantorDobUsingGET(params: { guarantorDob: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorDobUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadListResponse>(`/private/guarantor/read/by-guarantor-dob/${params.guarantorDob}`);
      return data;
    },
  });
}

/** readByGuarantorEmail */
export function useReadByGuarantorEmailUsingGET(params: { guarantorEmail: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorEmailUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadSingleResponse>(`/private/guarantor/read/by-guarantor-email/${params.guarantorEmail}`);
      return data;
    },
  });
}

/** readByGuarantorFirstName */
export function useReadByGuarantorFirstNameUsingGET(params: { guarantorFirstName: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorFirstNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadListResponse>(`/private/guarantor/read/by-guarantor-first-name/${params.guarantorFirstName}`);
      return data;
    },
  });
}

/** readByGuarantorGender */
export function useReadByGuarantorGenderUsingGET(params: { guarantorGender: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorGenderUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadListResponse>(`/private/guarantor/read/by-guarantor-gender/${params.guarantorGender}`);
      return data;
    },
  });
}

/** readByGuarantorId */
export function useReadByGuarantorIdUsingGET(params: { guarantorId: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadListResponse>(`/private/guarantor/read/by-guarantor-id/${params.guarantorId}`);
      return data;
    },
  });
}

/** readByGuarantorLastName */
export function useReadByGuarantorLastNameUsingGET(params: { guarantorLastName: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorLastNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadListResponse>(`/private/guarantor/read/by-guarantor-last-name/${params.guarantorLastName}`);
      return data;
    },
  });
}

/** readByGuarantorMiddleName */
export function useReadByGuarantorMiddleNameUsingGET(params: { guarantorMiddleName: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorMiddleNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadListResponse>(`/private/guarantor/read/by-guarantor-middle-name/${params.guarantorMiddleName}`);
      return data;
    },
  });
}

/** readByGuarantorPhoneNumber */
export function useReadByGuarantorPhoneNumberUsingGET(params: { guarantorCountryCode: string; guarantorPhoneNumber: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorPhoneNumberUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadSingleResponse>(`/private/guarantor/read/by-guarantor-phone`, { params: { guarantorCountryCode: params.guarantorCountryCode, guarantorPhoneNumber: params.guarantorPhoneNumber } });
      return data;
    },
  });
}

/** readByGuarantorStatus */
export function useReadByGuarantorStatusUsingGET(params: { guarantorStatus: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadListResponse>(`/private/guarantor/read/by-guarantor-status/${params.guarantorStatus}`);
      return data;
    },
  });
}

/** readByGuarantorUpdatedAt */
export function useReadByGuarantorUpdatedAtUsingGET(params: { guarantorUpdatedAt: string }) {
  return useQuery({
    queryKey: ['guarantor-controller', 'readByGuarantorUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorReadListResponse>(`/private/guarantor/read/by-guarantor-updated-at/${params.guarantorUpdatedAt}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST7Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: GuarantorUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/guarantor/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guarantor-controller'] });
    },
  });
}
