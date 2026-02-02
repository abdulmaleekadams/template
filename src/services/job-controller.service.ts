import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api.service';
import type { BaseResponse } from '@/types/responses';

/** businessOnboardingJob */
export function useBusinessOnboardingJobUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post<BaseResponse>(`/private/job/star/business-onboarding`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['job-controller'] });
    },
  });
}

/** entry */
export function useEntryUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post<BaseResponse>(`/private/job/star/entry`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['job-controller'] });
    },
  });
}

/** retailOnboardingJob */
export function useRetailOnboardingJobUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post<BaseResponse>(`/private/job/star/retail-onboarding`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['job-controller'] });
    },
  });
}

/** upgradeTier */
export function useUpgradeTierUsingPOSTMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post<BaseResponse>(`/private/job/star/upgrade-tier`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['job-controller'] });
    },
  });
}
