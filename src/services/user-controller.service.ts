import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { UserDeleteRequest, UserUpdateRequest } from '@/types/requests';
import type { BaseResponse, UserReadListResponse, UserReadSingleResponse } from '@/types/responses';
import type { UserEmailChange } from '@/types/models';

/** delete */
export function useDeleteUsingPOST17Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/user/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET19(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readUsingGET19', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByUId */
export function useReadByUIdUsingGET(params: { uId: number }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadSingleResponse>(`/private/user/read/by-u-id/${params.uId}`);
      return data;
    },
  });
}

/** readByUserCreatedAt */
export function useReadByUserCreatedAtUsingGET(params: { userCreatedAt: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read/by-user-created-at/${params.userCreatedAt}`);
      return data;
    },
  });
}

/** readByUserDob */
export function useReadByUserDobUsingGET(params: { userDob: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserDobUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read/by-user-dob/${params.userDob}`);
      return data;
    },
  });
}

/** readByUserEmail */
export function useReadByUserEmailUsingGET(params: { userEmail: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserEmailUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadSingleResponse>(`/private/user/read/by-user-email/${params.userEmail}`);
      return data;
    },
  });
}

/** readByUserFirstName */
export function useReadByUserFirstNameUsingGET(params: { userFirstName: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserFirstNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read/by-user-firstname/${params.userFirstName}`);
      return data;
    },
  });
}

/** readByUserGender */
export function useReadByUserGenderUsingGET(params: { userGender: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserGenderUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read/by-user-gender/${params.userGender}`);
      return data;
    },
  });
}

/** readByUserId */
export function useReadByUserIdUsingGET(params: { userId: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read/by-user-id/${params.userId}`);
      return data;
    },
  });
}

/** readByUserLastName */
export function useReadByUserLastNameUsingGET(params: { userLastName: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserLastNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read/by-user-lastname/${params.userLastName}`);
      return data;
    },
  });
}

/** readByUserMiddleName */
export function useReadByUserMiddleNameUsingGET(params: { userMiddleName: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserMiddleNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read/by-user-middle-name/${params.userMiddleName}`);
      return data;
    },
  });
}

/** readByUserPhone */
export function useReadByUserPhoneUsingGET(params: { userPhoneNumber: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserPhoneUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read/by-user-phone/${params.userPhoneNumber}`);
      return data;
    },
  });
}

/** readByUserStatus */
export function useReadByUserStatusUsingGET(params: { userStatus: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read/by-user-status/${params.userStatus}`);
      return data;
    },
  });
}

/** readByUserUpdatedAt */
export function useReadByUserUpdatedAtUsingGET(params: { userUpdatedAt: string }) {
  return useQuery({
    queryKey: ['user-controller', 'readByUserUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<UserReadListResponse>(`/private/user/read/by-user-updated-at/${params.userUpdatedAt}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST14Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/user/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-controller'] });
    },
  });
}

/** emailChange */
export function useEmailChangeUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: UserEmailChange }) => {
      const { data } = await api.post<BaseResponse>(`/private/user/update/change-email`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-controller'] });
    },
  });
}
