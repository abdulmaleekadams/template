import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';

/** handleError */
export function useHandleErrorUsingGET() {
  return useQuery({
    queryKey: ['error-controller', 'handleErrorUsingGET'],
    queryFn: async () => {
      const { data } = await api.get(`/dev/error`);
      return data;
    },
  });
}

/** handleError */
export function useHandleErrorUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post(`/dev/error`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['error-controller'] });
    },
  });
}

/** handleError */
export function useHandleErrorUsingPUTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.put(`/dev/error`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['error-controller'] });
    },
  });
}

/** handleError */
export function useHandleErrorUsingPATCHMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.patch(`/dev/error`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['error-controller'] });
    },
  });
}

/** handleError */
export function useHandleErrorUsingDELETEMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.delete(`/dev/error`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['error-controller'] });
    },
  });
}
