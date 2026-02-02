import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { BusinessInviteRequest, UpdateTeamMemberRoleRequest } from '@/types/requests';
import type { BaseResponse, BusinessInvitationReadListResponse, BusinessTeamMemberReadListResponse } from '@/types/responses';

/** resendInvitation */
export function useResendInvitationUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { invitationId: string }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/business/team/create/invitation/${params.invitationId}/resend`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-team-controller'] });
    },
  });
}

/** inviteTeamMember */
export function useInviteTeamMemberUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessInviteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/business/team/create/invite`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-team-controller'] });
    },
  });
}

/** resendInvitationCts */
export function useResendInvitationCtsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { invitationId: string }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/business/team/cts-create/invitation/${params.invitationId}/resend`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-team-controller'] });
    },
  });
}

/** inviteTeamMemberCts */
export function useInviteTeamMemberCtsUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: BusinessInviteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/dev/private/business/team/cts-create/invite`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-team-controller'] });
    },
  });
}

/** cancelInvitationCts */
export function useCancelInvitationCtsUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { invitationId: string }) => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/business/team/cts-delete/invitation/${params.invitationId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-team-controller'] });
    },
  });
}

/** removeTeamMemberCts */
export function useRemoveTeamMemberCtsUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { memberId: string }) => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/business/team/cts-delete/member/${params.memberId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-team-controller'] });
    },
  });
}

/** getInvitationsCts */
export function useGetInvitationsCtsUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-team-controller', 'getInvitationsCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessInvitationReadListResponse>(`/dev/private/business/team/cts-read/${params.businessId}/invitations`);
      return data;
    },
  });
}

/** getTeamMembersCts */
export function useGetTeamMembersCtsUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-team-controller', 'getTeamMembersCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessTeamMemberReadListResponse>(`/dev/private/business/team/cts-read/${params.businessId}/members`);
      return data;
    },
  });
}

/** updateTeamMemberRoleCts */
export function useUpdateTeamMemberRoleCtsUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { memberId: string; body: UpdateTeamMemberRoleRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/business/team/cts-update/member/${params.memberId}/role`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-team-controller'] });
    },
  });
}

/** cancelInvitation */
export function useCancelInvitationUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { invitationId: string }) => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/business/team/invitation/${params.invitationId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-team-controller'] });
    },
  });
}

/** removeTeamMember */
export function useRemoveTeamMemberUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { memberId: string }) => {
      const { data } = await api.delete<BaseResponse>(`/dev/private/business/team/member/${params.memberId}`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-team-controller'] });
    },
  });
}

/** getInvitations */
export function useGetInvitationsUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-team-controller', 'getInvitationsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessInvitationReadListResponse>(`/dev/private/business/team/read/${params.businessId}/invitations`);
      return data;
    },
  });
}

/** getTeamMembers */
export function useGetTeamMembersUsingGET(params: { businessId: string }) {
  return useQuery({
    queryKey: ['business-team-controller', 'getTeamMembersUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BusinessTeamMemberReadListResponse>(`/dev/private/business/team/read/${params.businessId}/members`);
      return data;
    },
  });
}

/** updateTeamMemberRole */
export function useUpdateTeamMemberRoleUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { memberId: string; body: UpdateTeamMemberRoleRequest }) => {
      const { data } = await api.put<BaseResponse>(`/dev/private/business/team/update/member/${params.memberId}/role`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['business-team-controller'] });
    },
  });
}
