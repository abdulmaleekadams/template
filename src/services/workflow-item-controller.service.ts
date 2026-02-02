import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { WorkflowItemCreateRequest, WorkflowItemDeleteRequest, WorkflowItemUpdateRequest } from '@/types/requests';
import type { BaseCreateResponse, BaseReadListResponseWorkflowItemReadResponse, BaseReadResponseWorkflowItemReadResponse, BaseResponse, WorkflowItemReadListResponse } from '@/types/responses';

/** create */
export function useCreateUsingPOST14Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WorkflowItemCreateRequest }) => {
      const { data } = await api.post<BaseCreateResponse>(`/private/workflow-item/create`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workflow-item-controller'] });
    },
  });
}

/** bulkCreate */
export function useBulkCreateUsingPOST12Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WorkflowItemCreateRequest[] }) => {
      const { data } = await api.post<BaseResponse>(`/private/workflow-item/create/bulk`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workflow-item-controller'] });
    },
  });
}

/** delete */
export function useDeleteUsingPOST20Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WorkflowItemDeleteRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/workflow-item/delete`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workflow-item-controller'] });
    },
  });
}

/** read */
export function useReadUsingGET22(params: { endDate?: string; page?: number; pageSize?: number; readAll?: boolean; searchParam?: string; startDate?: string }) {
  return useQuery({
    queryKey: ['workflow-item-controller', 'readUsingGET22', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadListResponseWorkflowItemReadResponse>(`/private/workflow-item/read`, { params: { endDate: params.endDate, page: params.page, pageSize: params.pageSize, readAll: params.readAll, searchParam: params.searchParam, startDate: params.startDate } });
      return data;
    },
  });
}

/** readByWorkflowItemCreatedAt */
export function useReadByWorkflowItemCreatedAtUsingGET(params: { workflowItemCreatedAt: string }) {
  return useQuery({
    queryKey: ['workflow-item-controller', 'readByWorkflowItemCreatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WorkflowItemReadListResponse>(`/private/workflow-item/read/by-workflow-item-created-at/${params.workflowItemCreatedAt}`);
      return data;
    },
  });
}

/** readByWorkflowItemDocumentTypeCode */
export function useReadByWorkflowItemDocumentTypeCodeUsingGET(params: { workflowItemDocumentTypeCode: string }) {
  return useQuery({
    queryKey: ['workflow-item-controller', 'readByWorkflowItemDocumentTypeCodeUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WorkflowItemReadListResponse>(`/private/workflow-item/read/by-workflow-item-document-type-code/${params.workflowItemDocumentTypeCode}`);
      return data;
    },
  });
}

/** readByWorkflowItemId */
export function useReadByWorkflowItemIdUsingGET(params: { workflowItemId: number }) {
  return useQuery({
    queryKey: ['workflow-item-controller', 'readByWorkflowItemIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadResponseWorkflowItemReadResponse>(`/private/workflow-item/read/by-workflow-item-id/${params.workflowItemId}`);
      return data;
    },
  });
}

/** readByWorkflowItemStatus */
export function useReadByWorkflowItemStatusUsingGET(params: { workflowItemStatus: string }) {
  return useQuery({
    queryKey: ['workflow-item-controller', 'readByWorkflowItemStatusUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WorkflowItemReadListResponse>(`/private/workflow-item/read/by-workflow-item-status/${params.workflowItemStatus}`);
      return data;
    },
  });
}

/** readByWorkflowItemUpdatedAt */
export function useReadByWorkflowItemUpdatedAtUsingGET(params: { workflowItemUpdatedAt: string }) {
  return useQuery({
    queryKey: ['workflow-item-controller', 'readByWorkflowItemUpdatedAtUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<WorkflowItemReadListResponse>(`/private/workflow-item/read/by-workflow-item-updated-at/${params.workflowItemUpdatedAt}`);
      return data;
    },
  });
}

/** readByWorkflowItemWorkflowId */
export function useReadByWorkflowItemWorkflowIdUsingGET(params: { workflowItemWorkflowId: number }) {
  return useQuery({
    queryKey: ['workflow-item-controller', 'readByWorkflowItemWorkflowIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadListResponseWorkflowItemReadResponse>(`/private/workflow-item/read/by-workflow-item-workflow-id/${params.workflowItemWorkflowId}`);
      return data;
    },
  });
}

/** readWorkflowItemByTierId */
export function useReadWorkflowItemByTierIdUsingGET(params: { tierId: number }) {
  return useQuery({
    queryKey: ['workflow-item-controller', 'readWorkflowItemByTierIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BaseReadListResponseWorkflowItemReadResponse>(`/private/workflow-item/read/workflow-item-by-tier-id/${params.tierId}`);
      return data;
    },
  });
}

/** update */
export function useUpdateUsingPOST17Mutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { body: WorkflowItemUpdateRequest }) => {
      const { data } = await api.post<BaseResponse>(`/private/workflow-item/update`, params.body);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workflow-item-controller'] });
    },
  });
}
