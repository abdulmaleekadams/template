import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { RetailBatchRecordCreateFailedRequest, RetailBatchRecordCreateRequest, RetailBatchRecordDeleteRequest, RetailBatchRecordUpdateRequest, RetailDeleteRequest, RetailOnboardingRequest, RetailUpdateRequest } from '@/types/requests';
import type { BaseCreateResponse, BaseReadListResponseRetailReadResponse, BaseReadResponseRetailReadResponse, BaseResponse, RetailBatchRecordListResponse, RetailBatchRecordSingleResponse, RetailFullDetailsResponse, RetailReadListResponse, RetailReadSingleResponse } from '@/types/responses';

/** bulkCreate */
export function useBulkCreateUsingPOST9Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RetailBatchRecordCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/retail/create/batch-record`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-controller'] });
    },
  });
}

/** bulkFailedCreate */
export function useBulkFailedCreateUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RetailBatchRecordCreateFailedRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/retail/create/batch-record-failed`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-controller'] });
    },
  });
}

/** onboarding */
export function useOnboardingUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RetailOnboardingRequest }) => {
      const { data } = await api.post<BaseCreateResponse>(`/private/retail/create/onboarding`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST14Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RetailDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/retail/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST13Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RetailBatchRecordDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/retail/delete/batch-record`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET16(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readUsingGET16', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadListResponseRetailReadResponse>(`/private/retail/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readBatchRecord */
export function useReadBatchRecordUsingGET2(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readBatchRecordUsingGET2', params],
    queryFn: async () => {
      const { data } = await api.get<RetailBatchRecordListResponse>(`/private/retail/read/batch-record`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readBatchRecord */
export function useReadBatchRecordUsingGET3(params: { reference: string; endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readBatchRecordUsingGET3', params],
    queryFn: async () => {
      const { data } = await api.get<RetailBatchRecordListResponse>(`/private/retail/read/batch-record-by-batch-reference/${params.reference}`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readRetailBatchRecordById */
export function useReadRetailBatchRecordByIdUsingGET(params: { id: number }) {
  return useQuery({
    queryKey: ['retail-controller', 'readRetailBatchRecordByIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailBatchRecordSingleResponse>(`/private/retail/read/batch-record-by-id/${params.id}`);
      return data;
    },
  });
}

/** readByRetId */
export function useReadByRetIdUsingGET(params: { retId: number }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadResponseRetailReadResponse>(`/private/retail/read/by-ret-id/${params.retId}`);
      return data;
    },
  });
}

/** readByRetailCreatedAt */
export function useReadByRetailCreatedAtUsingGET(params: { retailCreatedAt: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadListResponse>(`/private/retail/read/by-retail-created-at/${params.retailCreatedAt}`);
      return data;
    },
  });
}

/** readByRetailDob */
export function useReadByRetailDobUsingGET(params: { retailDob: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailDobUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadListResponse>(`/private/retail/read/by-retail-dob/${params.retailDob}`);
      return data;
    },
  });
}

/** readByRetailEmail */
export function useReadByRetailEmailUsingGET(params: { retailEmail: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailEmailUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadSingleResponse>(`/private/retail/read/by-retail-email/${params.retailEmail}`);
      return data;
    },
  });
}

/** readByRetailFirstName */
export function useReadByRetailFirstNameUsingGET(params: { retailFirstName: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailFirstNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadListResponse>(`/private/retail/read/by-retail-firstname/${params.retailFirstName}`);
      return data;
    },
  });
}

/** readByRetailGender */
export function useReadByRetailGenderUsingGET(params: { retailGender: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailGenderUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadListResponse>(`/private/retail/read/by-retail-gender/${params.retailGender}`);
      return data;
    },
  });
}

/** readByRetailId */
export function useReadByRetailIdUsingGET(params: { retailId: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadResponseRetailReadResponse>(`/private/retail/read/by-retail-id/${params.retailId}`);
      return data;
    },
  });
}

/** readByRetailInviteCode */
export function useReadByRetailInviteCodeUsingGET(params: { retailInviteCode: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailInviteCodeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadListResponse>(`/private/retail/read/by-retail-invite-code/${params.retailInviteCode}`);
      return data;
    },
  });
}

/** readByRetailLastName */
export function useReadByRetailLastNameUsingGET(params: { retailLastName: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailLastNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadListResponse>(`/private/retail/read/by-retail-lastname/${params.retailLastName}`);
      return data;
    },
  });
}

/** readByRetailMiddleName */
export function useReadByRetailMiddleNameUsingGET(params: { retailMiddleName: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailMiddleNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadListResponse>(`/private/retail/read/by-retail-middle-name/${params.retailMiddleName}`);
      return data;
    },
  });
}

/** readByRetailPhone */
export function useReadByRetailPhoneUsingGET(params: { retailCountryCode: string; retailPhoneNumber: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailPhoneUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadSingleResponse>(`/private/retail/read/by-retail-phone`, { params: { retailCountryCode: params.retailCountryCode, retailPhoneNumber: params.retailPhoneNumber } });
      return data;
    },
  });
}

/** readByRetailReferralCode */
export function useReadByRetailReferralCodeUsingGET(params: { retailReferralCode: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailReferralCodeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadSingleResponse>(`/private/retail/read/by-retail-referral-code/${params.retailReferralCode}`);
      return data;
    },
  });
}

/** readByRetailStatus */
export function useReadByRetailStatusUsingGET(params: { retailStatus: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadListResponse>(`/private/retail/read/by-retail-status/${params.retailStatus}`);
      return data;
    },
  });
}

/** readByRetailTierId */
export function useReadByRetailTierIdUsingGET(params: { retailTierId: number }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailTierIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadListResponse>(`/private/retail/read/by-retail-tier-id/${params.retailTierId}`);
      return data;
    },
  });
}

/** readByRetailUpdatedAt */
export function useReadByRetailUpdatedAtUsingGET(params: { retailUpdatedAt: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readByRetailUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailReadListResponse>(`/private/retail/read/by-retail-updated-at/${params.retailUpdatedAt}`);
      return data;
    },
  });
}

/** readRetailFullDetailsByRetailId */
export function useReadRetailFullDetailsByRetailIdUsingGET(params: { retailId: string }) {
  return useQuery({
    queryKey: ['retail-controller', 'readRetailFullDetailsByRetailIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<RetailFullDetailsResponse>(`/private/retail/read/retail-full-details/by-retail-id/${params.retailId}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST12Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RetailUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/retail/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-controller'] });
    },
  });
}

/** updateRetailBatchRecord */
export function useUpdateRetailBatchRecordUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: RetailBatchRecordUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/retail/update/batch-record`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retail-controller'] });
    },
  });
}
