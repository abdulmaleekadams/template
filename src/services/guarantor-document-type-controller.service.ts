import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { GuarantorDocumentTypeCreateRequest, GuarantorDocumentTypeDeleteRequest, GuarantorDocumentTypeUpdateRequest } from '@/types/requests';
import type { BaseResponse, GuarantorDocumentTypeReadListResponse, GuarantorDocumentTypeReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST6Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: GuarantorDocumentTypeCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/guarantor-document-type/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guarantor-document-type-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST9Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: GuarantorDocumentTypeDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/guarantor-document-type/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guarantor-document-type-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET11(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['guarantor-document-type-controller', 'readUsingGET11', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorDocumentTypeReadListResponse>(`/private/guarantor-document-type/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByDocumentTypeId */
export function useReadByDocumentTypeIdUsingGET2(params: { guarantorDocumentTypeCode: string }) {
  return useQuery({
    queryKey: ['guarantor-document-type-controller', 'readByDocumentTypeIdUsingGET2', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorDocumentTypeReadSingleResponse>(`/private/guarantor-document-type/read/by-guarantor-document-type-Code/${params.guarantorDocumentTypeCode}`);
      return data;
    },
  });
}

/** readByDocumentTypeCreatedAt */
export function useReadByDocumentTypeCreatedAtUsingGET1(params: { guarantorDocumentTypeCreatedAt: string }) {
  return useQuery({
    queryKey: ['guarantor-document-type-controller', 'readByDocumentTypeCreatedAtUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorDocumentTypeReadListResponse>(`/private/guarantor-document-type/read/by-guarantor-document-type-created-at/${params.guarantorDocumentTypeCreatedAt}`);
      return data;
    },
  });
}

/** readByDocumentTypeId */
export function useReadByDocumentTypeIdUsingGET1(params: { guarantorDocumentTypeId: number }) {
  return useQuery({
    queryKey: ['guarantor-document-type-controller', 'readByDocumentTypeIdUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorDocumentTypeReadSingleResponse>(`/private/guarantor-document-type/read/by-guarantor-document-type-id/${params.guarantorDocumentTypeId}`);
      return data;
    },
  });
}

/** readByDocumentTypeName */
export function useReadByDocumentTypeNameUsingGET1(params: { guarantorDocumentTypeName: string }) {
  return useQuery({
    queryKey: ['guarantor-document-type-controller', 'readByDocumentTypeNameUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorDocumentTypeReadListResponse>(`/private/guarantor-document-type/read/by-guarantor-document-type-name/${params.guarantorDocumentTypeName}`);
      return data;
    },
  });
}

/** readByDocumentTypeStatus */
export function useReadByDocumentTypeStatusUsingGET1(params: { guarantorDocumentTypeStatus: string }) {
  return useQuery({
    queryKey: ['guarantor-document-type-controller', 'readByDocumentTypeStatusUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorDocumentTypeReadListResponse>(`/private/guarantor-document-type/read/by-guarantor-document-type-status/${params.guarantorDocumentTypeStatus}`);
      return data;
    },
  });
}

/** readByDocumentTypeUpdatedAt */
export function useReadByDocumentTypeUpdatedAtUsingGET1(params: { guarantorDocumentTypeUpdatedAt: string }) {
  return useQuery({
    queryKey: ['guarantor-document-type-controller', 'readByDocumentTypeUpdatedAtUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<GuarantorDocumentTypeReadListResponse>(`/private/guarantor-document-type/read/by-guarantor-document-type-updated-at/${params.guarantorDocumentTypeUpdatedAt}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST8Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: GuarantorDocumentTypeUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/guarantor-document-type/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guarantor-document-type-controller'] });
    },
  });
}
