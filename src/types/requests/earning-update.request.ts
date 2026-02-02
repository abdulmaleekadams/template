export interface EarningUpdateRequest {
  earningAmount?: number;
  earningId: string;
  earningImpressionId?: string;
  earningLinkCasterProfileId?: string;
  earningStatus?: 'CONFIRMED' | 'PAID' | 'PENDING';
  earningUpdatedAt?: string;
}
