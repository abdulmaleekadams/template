import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { BusinessBatchRecordCreateFailedRequest, BusinessBatchRecordCreateRequest, BusinessBatchRecordDeleteRequest, BusinessBatchRecordUpdateRequest, BusinessDeleteRequest, BusinessOnboardingRequest, BusinessUpdateRequest } from '@/types/requests';
import type { AccountMsLoginResponse, BaseCreateResponse, BaseReadResponseBusinessReadResponse, BaseResponse, BusinessBatchRecordListResponse, BusinessBatchRecordSingleResponse, BusinessFullDetailsResponse, BusinessReadListResponse } from '@/types/responses';

/** bulkCreate */
export function useBulkCreateUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessBatchRecordCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/business/create/batch-record`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-controller'] });
    },
  });
}

/** bulkFailedCreate */
export function useBulkFailedCreateUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessBatchRecordCreateFailedRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/business/create/batch-record-failed`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-controller'] });
    },
  });
}

/** onboarding */
export function useOnboardingUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessOnboardingRequest }) => {
      const { data } = await api.post<BaseCreateResponse>(`/private/business/create/onboarding`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/business/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-controller'] });
    },
  });
}

/** deleteBatchRecord */
export function useDeleteBatchRecordUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessBatchRecordDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/business/delete/batch-record`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET1(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/private/business/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readBatchRecord */
export function useReadBatchRecordUsingGET(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readBatchRecordUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessBatchRecordListResponse>(`/private/business/read/batch-record`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readBatchRecord */
export function useReadBatchRecordUsingGET1(params: { reference: string; endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readBatchRecordUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessBatchRecordListResponse>(`/private/business/read/batch-record-by-batch-reference/${params.reference}`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readBatchRecordById */
export function useReadBatchRecordByIdUsingGET(params: { batchRecordId: number }) {
  return useQuery({
    queryKey: ['business-controller', 'readBatchRecordByIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessBatchRecordSingleResponse>(`/private/business/read/batch-record-by-id/${params.batchRecordId}`);
      return data;
    },
  });
}

/** readBusinessFullDetailsByBusinessId */
export function useReadBusinessFullDetailsByBusinessIdUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readBusinessFullDetailsByBusinessIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessFullDetailsResponse>(`/private/business/read/business-full-details/by-business-id/${params.businessId}`);
      return data;
    },
  });
}

/** readByBusId */
export function useReadByBusIdUsingGET(params: { busId: number }) {
  return useQuery({
    queryKey: ['business-controller', 'readByBusIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadResponseBusinessReadResponse>(`/private/business/read/by-bus-id/${params.busId}`);
      return data;
    },
  });
}

/** readByBusinessCreatedAt */
export function useReadByBusinessCreatedAtUsingGET(params: { businessCreatedAt: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readByBusinessCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/private/business/read/by-business-created-at/${params.businessCreatedAt}`);
      return data;
    },
  });
}

/** readByBusinessId */
export function useReadByBusinessIdUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readByBusinessIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadResponseBusinessReadResponse>(`/private/business/read/by-business-id/${params.businessId}`);
      return data;
    },
  });
}

/** readByBusinessIndustryType */
export function useReadByBusinessIndustryTypeUsingGET(params: { businessIndustryType: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readByBusinessIndustryTypeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/private/business/read/by-business-industry-type/${params.businessIndustryType}`);
      return data;
    },
  });
}

/** readByBusinessName */
export function useReadByBusinessNameUsingGET(params: { businessName: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readByBusinessNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/private/business/read/by-business-name/${params.businessName}`);
      return data;
    },
  });
}

/** readByBusinessStatus */
export function useReadByBusinessStatusUsingGET(params: { businessStatus: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readByBusinessStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/private/business/read/by-business-status/${params.businessStatus}`);
      return data;
    },
  });
}

/** readByBusinessTierId */
export function useReadByBusinessTierIdUsingGET(params: { businessTierId: number }) {
  return useQuery({
    queryKey: ['business-controller', 'readByBusinessTierIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/private/business/read/by-business-tier-id/${params.businessTierId}`);
      return data;
    },
  });
}

/** readByBusinessType */
export function useReadByBusinessTypeUsingGET(params: { businessType: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readByBusinessTypeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/private/business/read/by-business-type/${params.businessType}`);
      return data;
    },
  });
}

/** readByBusinessUpdatedAt */
export function useReadByBusinessUpdatedAtUsingGET(params: { businessUpdatedAt: string }) {
  return useQuery({
    queryKey: ['business-controller', 'readByBusinessUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/private/business/read/by-business-updated-at/${params.businessUpdatedAt}`);
      return data;
    },
  });
}

/** readByBusinessUserId */
export function useReadByBusinessUserIdUsingGET(params: { businessUserId: number; page?: number; pageSize?: number; readAll?: boolean }) {
  return useQuery({
    queryKey: ['business-controller', 'readByBusinessUserIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/private/business/star/by-business-user-id/${params.businessUserId}`, { params: { page: params.page, pageSize: params.pageSize, readAll: params.readAll } });
      return data;
    },
  });
}

/** switchBusiness */
export function useSwitchBusinessUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-controller', 'switchBusinessUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<AccountMsLoginResponse>(`/private/business/star/switch-business/${params.businessId}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/business/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-controller'] });
    },
  });
}

/** updateBatchRecord */
export function useUpdateBatchRecordUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessBatchRecordUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/business/update/batch-record`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-controller'] });
    },
  });
}
