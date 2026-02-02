import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { WorkflowCreateRequest, WorkflowDeleteRequest, WorkflowUpdateOrderRequest, WorkflowUpdateRequest } from '@/types/requests';
import type { BaseCreateResponse, BaseReadListResponseWorkflowReadResponse, BaseReadResponseWorkflowReadResponse, BaseResponse, WorkflowReadListResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST13Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WorkflowCreateRequest }) => {
      const { data } = await api.post<BaseCreateResponse>(`/private/workflow/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workflow-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST19Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WorkflowDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/workflow/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workflow-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET21(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['workflow-controller', 'readUsingGET21', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadListResponseWorkflowReadResponse>(`/private/workflow/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByTierType */
export function useReadByTierTypeUsingGET(params: { workflowTierId: number }) {
  return useQuery({
    queryKey: ['workflow-controller', 'readByTierTypeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WorkflowReadListResponse>(`/private/workflow/read/by-tier-type/${params.workflowTierId}`);
      return data;
    },
  });
}

/** readByWorkflowCreatedAt */
export function useReadByWorkflowCreatedAtUsingGET(params: { workflowCreatedAt: string }) {
  return useQuery({
    queryKey: ['workflow-controller', 'readByWorkflowCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WorkflowReadListResponse>(`/private/workflow/read/by-workflow-created-at/${params.workflowCreatedAt}`);
      return data;
    },
  });
}

/** readByWorkflowId */
export function useReadByWorkflowIdUsingGET(params: { workflowId: number }) {
  return useQuery({
    queryKey: ['workflow-controller', 'readByWorkflowIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadResponseWorkflowReadResponse>(`/private/workflow/read/by-workflow-id/${params.workflowId}`);
      return data;
    },
  });
}

/** readByWorkflowName */
export function useReadByWorkflowNameUsingGET(params: { workflowName: string }) {
  return useQuery({
    queryKey: ['workflow-controller', 'readByWorkflowNameUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WorkflowReadListResponse>(`/private/workflow/read/by-workflow-name/${params.workflowName}`);
      return data;
    },
  });
}

/** readByWorkflowOrder */
export function useReadByWorkflowOrderUsingGET(params: { workflowOrder: number }) {
  return useQuery({
    queryKey: ['workflow-controller', 'readByWorkflowOrderUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadListResponseWorkflowReadResponse>(`/private/workflow/read/by-workflow-order/${params.workflowOrder}`);
      return data;
    },
  });
}

/** readByWorkflowStatus */
export function useReadByWorkflowStatusUsingGET(params: { workflowStatus: string }) {
  return useQuery({
    queryKey: ['workflow-controller', 'readByWorkflowStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WorkflowReadListResponse>(`/private/workflow/read/by-workflow-status/${params.workflowStatus}`);
      return data;
    },
  });
}

/** readByWorkflowTierId */
export function useReadByWorkflowTierIdUsingGET(params: { workflowTierId: number }) {
  return useQuery({
    queryKey: ['workflow-controller', 'readByWorkflowTierIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WorkflowReadListResponse>(`/private/workflow/read/by-workflow-tier-id/${params.workflowTierId}`);
      return data;
    },
  });
}

/** readByWorkflowUpdatedAt */
export function useReadByWorkflowUpdatedAtUsingGET(params: { workflowUpdatedAt: string }) {
  return useQuery({
    queryKey: ['workflow-controller', 'readByWorkflowUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WorkflowReadListResponse>(`/private/workflow/read/by-workflow-updated-at/${params.workflowUpdatedAt}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST16Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WorkflowUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/workflow/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workflow-controller'] });
    },
  });
}

/** updateOrder */
export function useUpdateOrderUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WorkflowUpdateOrderRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/workflow/update/order`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workflow-controller'] });
    },
  });
}
