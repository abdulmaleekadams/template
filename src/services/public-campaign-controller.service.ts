import { useQuery } from '@tanstack/react-query';
import { api } from './api.service';
import type { CampaignReadListResponse } from '@/types/responses';

/** findPublic */
export function useFindPublicUsingGET(params: { campaignId?: string; campaignAdvertiserId?: string; campaignStatus?: string; limit?: number; offset?: number }) {
  return useQuery({
    queryKey: ['public-campaign-controller', 'findPublicUsingGET', params],
    queryFn: async () => {
      const { data } = await api.get<CampaignReadListResponse>(`/dev/public/campaign/find`, { params: { campaignId: params.campaignId, campaignAdvertiserId: params.campaignAdvertiserId, campaignStatus: params.campaignStatus, limit: params.limit, offset: params.offset } });
      return data;
    },
  });
}
