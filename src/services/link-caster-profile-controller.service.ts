import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { LinkCasterProfileCreateRequest, LinkCasterProfileUpdateRequest } from '@/types/requests';
import type { BasePaginatedResponseLinkCasterProfileDetailsResponse, BaseResponse, LinkCasterProfileDetailsReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST7Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LinkCasterProfileCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/linkcaster-profile/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['link-caster-profile-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST7Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LinkCasterProfileCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/linkcaster-profile/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['link-caster-profile-controller'] });
    },
  });
}

/** createCts */
export function useCreateCtsUsingPOST3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LinkCasterProfileCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/linkcaster-profile/cts-create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['link-caster-profile-controller'] });
    },
  });
}

/** bulkCreateCts */
export function useBulkCreateCtsUsingPOST3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LinkCasterProfileCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/linkcaster-profile/cts-create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['link-caster-profile-controller'] });
    },
  });
}

/** deleteCts */
export function useDeleteCtsUsingDELETE3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/linkcaster-profile/cts-delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['link-caster-profile-controller'] });
    },
  });
}

/** readLinkCasterProfilesCts */
export function useReadLinkCasterProfilesCtsUsingGET(params: { linkCasterProfileId?: string; linkCasterProfileUserId?: string; verificationStatus?: 'ACTIVE' | 'DELETED' | 'PENDING' | 'VERIFIED'; displayNameSearch?: string; minEarnings?: number; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['link-caster-profile-controller', 'readLinkCasterProfilesCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BasePaginatedResponseLinkCasterProfileDetailsResponse>(`/dev/private/linkcaster-profile/cts-read/linkcaster-profiles`, { params: { linkCasterProfileId: params.linkCasterProfileId, linkCasterProfileUserId: params.linkCasterProfileUserId, verificationStatus: params.verificationStatus, displayNameSearch: params.displayNameSearch, minEarnings: params.minEarnings, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getByIdCts */
export function useGetByIdCtsUsingGET2(params: { linkCasterProfileId: string }) {
  return useQuery({
    queryKey: ['link-caster-profile-controller', 'getByIdCtsUsingGET2', params],
    queryFn: async () => {
      const { data } = await api.get<LinkCasterProfileDetailsReadSingleResponse>(`/dev/private/linkcaster-profile/cts-read/${params.linkCasterProfileId}`);
      return data;
    },
  });
}

/** updateCts */
export function useUpdateCtsUsingPUT3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LinkCasterProfileUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/linkcaster-profile/cts-update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['link-caster-profile-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingDELETE7Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/linkcaster-profile/delete`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['link-caster-profile-controller'] });
    },
  });
}

/** readLinkCasterProfiles */
export function useReadLinkCasterProfilesUsingGET(params: { linkCasterProfileId?: string; linkCasterProfileUserId?: string; verificationStatus?: 'ACTIVE' | 'DELETED' | 'PENDING' | 'VERIFIED'; displayNameSearch?: string; minEarnings?: number; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['link-caster-profile-controller', 'readLinkCasterProfilesUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BasePaginatedResponseLinkCasterProfileDetailsResponse>(`/dev/private/linkcaster-profile/read/linkcaster-profiles`, { params: { linkCasterProfileId: params.linkCasterProfileId, linkCasterProfileUserId: params.linkCasterProfileUserId, verificationStatus: params.verificationStatus, displayNameSearch: params.displayNameSearch, minEarnings: params.minEarnings, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getById */
export function useGetByIdUsingGET1(params: { linkCasterProfileId: string }) {
  return useQuery({
    queryKey: ['link-caster-profile-controller', 'getByIdUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<LinkCasterProfileDetailsReadSingleResponse>(`/dev/private/linkcaster-profile/read/${params.linkCasterProfileId}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPUT7Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LinkCasterProfileUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/linkcaster-profile/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['link-caster-profile-controller'] });
    },
  });
}
