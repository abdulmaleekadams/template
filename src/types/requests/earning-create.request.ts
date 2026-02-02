export interface EarningCreateRequest {
  earningAmount?: number;
  earningCreatedAt?: string;
  earningImpressionId: string;
  earningLinkCasterProfileId: string;
  earningStatus?: 'CONFIRMED' | 'PAID' | 'PENDING';
  earningUpdatedAt?: string;
}
