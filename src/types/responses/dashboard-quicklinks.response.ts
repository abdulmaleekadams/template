import type { QuicklinkItem } from '../models/quicklink-item.model';

export interface DashboardQuicklinksResponse {
  recentBusinesses: QuicklinkItem[];
  recentCampaigns: QuicklinkItem[];
  recentLinkcasters: QuicklinkItem[];
}
