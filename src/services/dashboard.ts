import {
  mockDashboardService,
  type DashboardService,
} from '@/services/mock/dashboard';

export type {
  AdminDashboardData,
  DashboardResult,
  DashboardService,
  GuruAttentionItem,
  GuruDashboardData,
  GuruScheduleItem,
  SppChartPoint,
  UnpaidSppItem,
  WaliChildSummary,
  WaliDashboardData,
} from '@/services/mock/dashboard';

/**
 * Titik masuk layanan dashboard untuk seluruh layar.
 * Ganti implementasi di sini saat backend sungguhan siap.
 */
export const dashboardService: DashboardService = mockDashboardService;
