import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { BusinessCreateRequest, BusinessInviteRequest, BusinessUpdateRequest, ChangePasswordRequest, LinkCasterProfileCreateRequest, LinkCasterProfileUpdateRequest, SocialMediaAccountCreateRequest, SocialMediaAccountUpdateRequest, UpdateTeamMemberRoleRequest, UserUpdateRequest } from '@/types/requests';
import type { BaseResponse, BusinessInvitationReadListResponse, BusinessReadListResponse, BusinessReadSingleResponse, BusinessTeamMemberReadListResponse, LinkCasterProfileDetailsReadSingleResponse, SocialMediaAccountReadListResponse, UserReadSingleResponse } from '@/types/responses';

/** createBusiness */
export function useCreateBusinessUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/user-account/cts-create/business`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** inviteTeamMember */
export function useInviteTeamMemberUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { businessId: string; body: BusinessInviteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/user-account/cts-create/business/${params.businessId}/invite`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** resendInvitation */
export function useResendInvitationUsingPOST1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { invitationId: string }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/user-account/cts-create/invitation/${params.invitationId}/resend`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** createLinkCasterProfile */
export function useCreateLinkCasterProfileUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LinkCasterProfileCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/user-account/cts-create/linkcaster-profile`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** createSocialMediaAccount */
export function useCreateSocialMediaAccountUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SocialMediaAccountCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/user-account/cts-create/social-media-account`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** deleteOwnBusiness */
export function useDeleteOwnBusinessUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { businessId: string }) => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/user-account/cts-delete/business/${params.businessId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** removeTeamMember */
export function useRemoveTeamMemberUsingDELETE1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { businessId: string; memberId: string }) => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/user-account/cts-delete/business/${params.businessId}/team-member/${params.memberId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** cancelInvitation */
export function useCancelInvitationUsingDELETE1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { invitationId: string }) => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/user-account/cts-delete/invitation/${params.invitationId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** deleteOwnLinkCasterProfile */
export function useDeleteOwnLinkCasterProfileUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { profileId: string }) => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/user-account/cts-delete/linkcaster-profile/${params.profileId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** deleteOwnSocialMediaAccount */
export function useDeleteOwnSocialMediaAccountUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { accountId: string }) => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/user-account/cts-delete/social-media-account/${params.accountId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** getOwnBusiness */
export function useGetOwnBusinessUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['user-account-controller', 'getOwnBusinessUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadSingleResponse>(`/dev/private/user-account/cts-read/business/${params.businessId}`);
      return data;
    },
  });
}

/** getBusinessInvitations */
export function useGetBusinessInvitationsUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['user-account-controller', 'getBusinessInvitationsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessInvitationReadListResponse>(`/dev/private/user-account/cts-read/business/${params.businessId}/invitations`);
      return data;
    },
  });
}

/** getBusinessTeamMembers */
export function useGetBusinessTeamMembersUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['user-account-controller', 'getBusinessTeamMembersUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessTeamMemberReadListResponse>(`/dev/private/user-account/cts-read/business/${params.businessId}/team-members`);
      return data;
    },
  });
}

/** getOwnBusinesses */
export function useGetOwnBusinessesUsingGET(params: { businessStatus?: 'ACTIVE' | 'DELETED' | 'PENDING' | 'VERIFIED'; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['user-account-controller', 'getOwnBusinessesUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessReadListResponse>(`/dev/private/user-account/cts-read/businesses`, { params: { businessStatus: params.businessStatus, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}

/** getOwnLinkCasterProfile */
export function useGetOwnLinkCasterProfileUsingGET() {
  return useQuery({
    queryKey: ['user-account-controller', 'getOwnLinkCasterProfileUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<LinkCasterProfileDetailsReadSingleResponse>(`/dev/private/user-account/cts-read/linkcaster-profile`);
      return data;
    },
  });
}

/** getOwnProfile */
export function useGetOwnProfileUsingGET() {
  return useQuery({
    queryKey: ['user-account-controller', 'getOwnProfileUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<UserReadSingleResponse>(`/dev/private/user-account/cts-read/profile`);
      return data;
    },
  });
}

/** getOwnSocialMediaAccounts */
export function useGetOwnSocialMediaAccountsUsingGET() {
  return useQuery({
    queryKey: ['user-account-controller', 'getOwnSocialMediaAccountsUsingGET'],
    queryFn: async () => {
      const { data } = await api.get<SocialMediaAccountReadListResponse>(`/dev/private/user-account/cts-read/social-media-accounts`);
      return data;
    },
  });
}

/** updateOwnBusiness */
export function useUpdateOwnBusinessUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/user-account/cts-update/business`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** updateTeamMemberRole */
export function useUpdateTeamMemberRoleUsingPUT1Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { businessId: string; memberId: string; body: UpdateTeamMemberRoleRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/user-account/cts-update/business/${params.businessId}/team-member/${params.memberId}/role`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** changePassword */
export function useChangePasswordUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: ChangePasswordRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/user-account/cts-update/change-password`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** updateOwnLinkCasterProfile */
export function useUpdateOwnLinkCasterProfileUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: LinkCasterProfileUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/user-account/cts-update/linkcaster-profile`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** updateOwnProfile */
export function useUpdateOwnProfileUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/user-account/cts-update/profile`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}

/** updateOwnSocialMediaAccount */
export function useUpdateOwnSocialMediaAccountUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: SocialMediaAccountUpdateRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/user-account/cts-update/social-media-account`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-account-controller'] });
    },
  });
}
