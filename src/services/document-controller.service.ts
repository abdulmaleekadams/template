import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { DocumentAcceptRequest, DocumentCreateRequest, DocumentDeleteRequest, DocumentRejectRequest, DocumentUpdateRequest, DocumentVerificationRequest } from '@/types/requests';
import type { BaseCreateResponse, BaseReadListResponseDocumentReadResponse, BaseReadResponseDocumentReadResponse, BaseReadResponseStandardVerificationResponse, BaseResponse, DocumentReadListResponse, DocumentTierWorkflowResponse, PresignedUrlResponse } from '@/types/responses';
import type { BaseReadListResponseVerifiedDocumentLog } from '@/types/models';

/** create */
export function useCreateUsingPOST3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentCreateRequest }) => {
      const { data } = await api.post<BaseCreateResponse>(`/private/document/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/document/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-controller'] });
    },
  });
}

/** verify */
export function useVerifyUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentVerificationRequest }) => {
      const { data } = await api.post<BaseReadResponseStandardVerificationResponse>(`/private/document/create/verify`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST6Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/document/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET7(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readUsingGET7', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadListResponseDocumentReadResponse>(`/private/document/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByDocumentCreatedAt */
export function useReadByDocumentCreatedAtUsingGET(params: { documentCreatedAt: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readByDocumentCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentReadListResponse>(`/private/document/read/by-document-created-at/${params.documentCreatedAt}`);
      return data;
    },
  });
}

/** readByDocumentCustomerIdAndDocumentStatus */
export function useReadByDocumentCustomerIdAndDocumentStatusUsingGET(params: { documentCustomerId: string; documentStatus: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readByDocumentCustomerIdAndDocumentStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentReadListResponse>(`/private/document/read/by-document-customer-id-and-document-status/${params.documentCustomerId}/${params.documentStatus}`);
      return data;
    },
  });
}

/** readByDocumentCustomerId */
export function useReadByDocumentCustomerIdUsingGET(params: { documentCustomerId: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readByDocumentCustomerIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentReadListResponse>(`/private/document/read/by-document-customer-id/${params.documentCustomerId}`);
      return data;
    },
  });
}

/** readByDocumentDirectorId */
export function useReadByDocumentDirectorIdUsingGET(params: { documentDirectorId: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readByDocumentDirectorIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadListResponseDocumentReadResponse>(`/private/document/read/by-document-director-id/${params.documentDirectorId}`);
      return data;
    },
  });
}

/** readByDocumentDocumentTypeCode */
export function useReadByDocumentDocumentTypeCodeUsingGET(params: { documentDocumentTypeCode: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readByDocumentDocumentTypeCodeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentReadListResponse>(`/private/document/read/by-document-document-type-code/${params.documentDocumentTypeCode}`);
      return data;
    },
  });
}

/** readByDocumentId */
export function useReadByDocumentIdUsingGET(params: { documentId: number }) {
  return useQuery({
    queryKey: ['document-controller', 'readByDocumentIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadResponseDocumentReadResponse>(`/private/document/read/by-document-id/${params.documentId}`);
      return data;
    },
  });
}

/** readByDocumentNumber */
export function useReadByDocumentNumberUsingGET(params: { documentNumber: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readByDocumentNumberUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentReadListResponse>(`/private/document/read/by-document-number/${params.documentNumber}`);
      return data;
    },
  });
}

/** readByDocumentStatus */
export function useReadByDocumentStatusUsingGET(params: { documentStatus: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readByDocumentStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentReadListResponse>(`/private/document/read/by-document-status/${params.documentStatus}`);
      return data;
    },
  });
}

/** readByDocumentUpdatedAt */
export function useReadByDocumentUpdatedAtUsingGET(params: { documentUpdatedAt: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readByDocumentUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentReadListResponse>(`/private/document/read/by-document-updated-at/${params.documentUpdatedAt}`);
      return data;
    },
  });
}

/** readDocumentByCustomerIdAndCustomerType */
export function useReadDocumentByCustomerIdAndCustomerTypeUsingGET(params: { customerId: string; customerType: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readDocumentByCustomerIdAndCustomerTypeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DocumentTierWorkflowResponse>(`/private/document/read/document-by-customer-id-and-customer-type`, { params: { customerId: params.customerId, customerType: params.customerType } });
      return data;
    },
  });
}

/** getAwsPresignedUrl */
export function useGetAwsPresignedUrlUsingGET(params: { documentCustomerId: string; documentPosition?: number; documentTypeCode: string; fileExtension: string }) {
  return useQuery({
    queryKey: ['document-controller', 'getAwsPresignedUrlUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<PresignedUrlResponse>(`/private/document/read/presigned-url`, { params: { documentCustomerId: params.documentCustomerId, documentPosition: params.documentPosition, documentTypeCode: params.documentTypeCode, fileExtension: params.fileExtension } });
      return data;
    },
  });
}

/** readVerifiedDocument */
export function useReadVerifiedDocumentUsingGET(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['document-controller', 'readVerifiedDocumentUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadListResponseVerifiedDocumentLog>(`/private/document/read/verified`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST5Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/document/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-controller'] });
    },
  });
}

/** accept */
export function useAcceptUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentAcceptRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/document/update/accept`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-controller'] });
    },
  });
}

/** reject */
export function useRejectUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DocumentRejectRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/document/update/reject`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document-controller'] });
    },
  });
}
