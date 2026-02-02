import type { Tier } from '../models/tier.model';

export interface TierReadSingleResponse {
  data: Tier;
  responseCode: string;
  responseMessage: string;
}
