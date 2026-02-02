export interface FlagSuspiciousImpressionRequest {
  autoDetected?: boolean;
  impressionId: string;
  reason?: string;
}
