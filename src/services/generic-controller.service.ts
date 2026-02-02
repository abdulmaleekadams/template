import { useQuery } from '@tanstack/react-query';
import { api } from './api.service';
import type { BasePaginatedResponseObject } from '@/types/models';

/** readByIdCts */
export function useReadByIdCtsUsingGET(params: { table: string; id: string }) {
  return useQuery({
    queryKey: ['generic-controller', 'readByIdCtsUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BasePaginatedResponseObject>(`/dev/private/${params.table}/cts-read/${params.id}`);
      return data;
    },
  });
}

/** readBy */
export function useReadByUsingGET(params: { table: string; column: string; value: string; orderBy?: string; pageSize?: number; offset?: number }) {
  return useQuery({
    queryKey: ['generic-controller', 'readByUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BasePaginatedResponseObject>(`/dev/private/${params.table}/read/${params.column}/${params.value}`, { params: { orderBy: params.orderBy, pageSize: params.pageSize, offset: params.offset } });
      return data;
    },
  });
}

/** readById */
export function useReadByIdUsingGET(params: { table: string; id: string }) {
  return useQuery({
    queryKey: ['generic-controller', 'readByIdUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<BasePaginatedResponseObject>(`/dev/private/${params.table}/read/${params.id}`);
      return data;
    },
  });
}

/** read */
export function useReadUsingGET1(params: { table: string; pageSize?: number; offset?: number }) {
  return useQuery({
    queryKey: ['generic-controller', 'readUsingGET1', params],
    queryFn: async () => {
      const { data } = await api.get<BasePaginatedResponseObject>(`/dev/private/${params.table}/${params.table}/read`, { params: { pageSize: params.pageSize, offset: params.offset } });
      return data;
    },
  });
}
