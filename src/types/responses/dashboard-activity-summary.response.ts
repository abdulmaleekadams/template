import type { ActivityItem } from '../models/activity-item.model';

export interface DashboardActivitySummaryResponse {
  activitiesOverTime: Record<string, number>;
  activityCountsByAction: Record<string, number>;
  activityCountsByModule: Record<string, number>;
  recentActivities: ActivityItem[];
}
