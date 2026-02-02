import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { DocumentTypeCreateRequest, DocumentTypeDeleteRequest, DocumentTypeUpdateRequest } from '@/types/requests';
import type { BaseResponse, DocumentTypeReadListResponse, DocumentTypeReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentTypeCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/document-type/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-type-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST5Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentTypeCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/document-type/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-type-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST7Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentTypeDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/document-type/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-type-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET8(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readUsingGET8', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadListResponse>(`/private/document-type/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByDocumentTypeCreatedAt */
export function useReadByDocumentTypeCreatedAtUsingGET(params: { documentTypeCreatedAt: string }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readByDocumentTypeCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadListResponse>(`/private/document-type/read/by-document-type-created-at/${params.documentTypeCreatedAt}`);
      return data;
    },
  });
}

/** readByDocumentTypeCustomerType */
export function useReadByDocumentTypeCustomerTypeUsingGET(params: { documentTypeCustomerType: string }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readByDocumentTypeCustomerTypeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadListResponse>(`/private/document-type/read/by-document-type-customer-type/${params.documentTypeCustomerType}`);
      return data;
    },
  });
}

/** readByDocumentTypeFileType */
export function useReadByDocumentTypeFileTypeUsingGET(params: { documentTypeFileType: string }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readByDocumentTypeFileTypeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadListResponse>(`/private/document-type/read/by-document-type-file-type/${params.documentTypeFileType}`);
      return data;
    },
  });
}

/** readByDocumentTypeId */
export function useReadByDocumentTypeIdUsingGET(params: { documentTypeId: number }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readByDocumentTypeIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadSingleResponse>(`/private/document-type/read/by-document-type-id/${params.documentTypeId}`);
      return data;
    },
  });
}

/** readByDocumentTypeName */
export function useReadByDocumentTypeNameUsingGET(params: { documentTypeName: string }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readByDocumentTypeNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadListResponse>(`/private/document-type/read/by-document-type-name/${params.documentTypeName}`);
      return data;
    },
  });
}

/** readByDocumentTypeStatus */
export function useReadByDocumentTypeStatusUsingGET(params: { documentTypeStatus: string }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readByDocumentTypeStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadListResponse>(`/private/document-type/read/by-document-type-status/${params.documentTypeStatus}`);
      return data;
    },
  });
}

/** readByDocumentTypeUpdatedAt */
export function useReadByDocumentTypeUpdatedAtUsingGET(params: { documentTypeUpdatedAt: string }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readByDocumentTypeUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadListResponse>(`/private/document-type/read/by-document-type-updated-at/${params.documentTypeUpdatedAt}`);
      return data;
    },
  });
}

/** readByDocumentTypeValueType */
export function useReadByDocumentTypeValueTypeUsingGET(params: { documentTypeValueType: string }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readByDocumentTypeValueTypeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadListResponse>(`/private/document-type/read/by-document-type-value-type/${params.documentTypeValueType}`);
      return data;
    },
  });
}

/** readByDocumentTypeViewType */
export function useReadByDocumentTypeViewTypeUsingGET(params: { documentTypeViewType: string }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readByDocumentTypeViewTypeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadListResponse>(`/private/document-type/read/by-document-type-view-type/${params.documentTypeViewType}`);
      return data;
    },
  });
}

/** readStandardByCountryCode */
export function useReadStandardByCountryCodeUsingGET(params: { documentTypeCountryCode: string }) {
  return useQuery({
    queryKey: ['document-type-controller', 'readStandardByCountryCodeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTypeReadListResponse>(`/private/document-type/read/standard-by-country-code/${params.documentTypeCountryCode}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST6Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentTypeUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/document-type/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-type-controller'] });
    },
  });
}
