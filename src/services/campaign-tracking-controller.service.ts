import { useQuery } from '@tanstack/react-query';
import { api } from './api.service';
import type { CampaignTrackingResponse } from '@/types/responses';

/** trackCampaignLink */
export function useTrackCampaignLinkUsingGET(params: { linkIdentifier: string; type?: string }) {
  return useQuery({
    queryKey: ['campaign-tracking-controller', 'trackCampaignLinkUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignTrackingResponse>(`/dev/public/campaign/track/${params.linkIdentifier}`, { params: { type: params.type } });
      return data;
    },
  });
}
