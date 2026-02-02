import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { DirectorCreateRequest, DirectorDeleteRequest, DirectorUpdateRequest } from '@/types/requests';
import type { BaseResponse, DirectorReadListResponse, DirectorReadSingleResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST2Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DirectorCreateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/director/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['director-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST3Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DirectorCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/director/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['director-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST5Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DirectorDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/director/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['director-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET6(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readUsingGET6', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByDirId */
export function useReadByDirIdUsingGET(params: { dirId: number }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadSingleResponse>(`/private/director/read/by-dir-id/${params.dirId}`);
      return data;
    },
  });
}

/** readByDirectorBusinessId */
export function useReadByDirectorBusinessIdUsingGET(params: { directorBusinessId: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorBusinessIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-business-id/${params.directorBusinessId}`);
      return data;
    },
  });
}

/** readByDirectorCreatedAt */
export function useReadByDirectorCreatedAtUsingGET(params: { directorCreatedAt: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-created-at/${params.directorCreatedAt}`);
      return data;
    },
  });
}

/** readByDirectorDob */
export function useReadByDirectorDobUsingGET(params: { directorDob: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorDobUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-dob/${params.directorDob}`);
      return data;
    },
  });
}

/** readByDirectorEmail */
export function useReadByDirectorEmailUsingGET(params: { directorEmail: number }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorEmailUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-email/${params.directorEmail}`);
      return data;
    },
  });
}

/** readByDirectorGender */
export function useReadByDirectorGenderUsingGET(params: { directorGender: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorGenderUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-gender/${params.directorGender}`);
      return data;
    },
  });
}

/** readByDirectorId */
export function useReadByDirectorIdUsingGET(params: { directorId: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadSingleResponse>(`/private/director/read/by-director-id/${params.directorId}`);
      return data;
    },
  });
}

/** readByDirectorName */
export function useReadByDirectorNameUsingGET(params: { directorName: number }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-name/${params.directorName}`);
      return data;
    },
  });
}

/** readByDirectorNationality */
export function useReadByDirectorNationalityUsingGET(params: { directorNationality: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorNationalityUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-nationality/${params.directorNationality}`);
      return data;
    },
  });
}

/** readByDirectorPhoneNumber */
export function useReadByDirectorPhoneNumberUsingGET(params: { directorPhoneNumber: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorPhoneNumberUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-phone-number/${params.directorPhoneNumber}`);
      return data;
    },
  });
}

/** readByDirectorStatus */
export function useReadByDirectorStatusUsingGET(params: { directorStatus: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-status/${params.directorStatus}`);
      return data;
    },
  });
}

/** readByDirectorType */
export function useReadByDirectorTypeUsingGET(params: { directorType: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorTypeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-type/${params.directorType}`);
      return data;
    },
  });
}

/** readByDirectorUpdatedAt */
export function useReadByDirectorUpdatedAtUsingGET(params: { directorUpdatedAt: string }) {
  return useQuery({
    queryKey: ['director-controller', 'readByDirectorUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<DirectorReadListResponse>(`/private/director/read/by-director-updated-at/${params.directorUpdatedAt}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST4Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: DirectorUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/director/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['director-controller'] });
    },
  });
}
