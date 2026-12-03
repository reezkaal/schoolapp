import {
  MOCK_ADMIN_DASHBOARD,
  MOCK_GURU_DASHBOARD,
  MOCK_WALI_DASHBOARD,
  type AdminDashboardData,
  type GuruDashboardData,
  type WaliDashboardData,
} from '@/data/mock/dashboard';

export type {
  AdminDashboardData,
  GuruAttentionItem,
  GuruDashboardData,
  GuruScheduleItem,
  SppChartPoint,
  UnpaidSppItem,
  WaliChildSummary,
  WaliDashboardData,
} from '@/data/mock/dashboard';

export type DashboardResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };

export interface DashboardService {
  getAdminDashboard(): Promise<DashboardResult<AdminDashboardData>>;
  getGuruDashboard(): Promise<DashboardResult<GuruDashboardData>>;
  getWaliDashboard(): Promise<DashboardResult<WaliDashboardData>>;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const mockDashboardService: DashboardService = {
  async getAdminDashboard() {
    await delay(180);
    return { ok: true, data: MOCK_ADMIN_DASHBOARD };
  },
  async getGuruDashboard() {
    await delay(180);
    return { ok: true, data: MOCK_GURU_DASHBOARD };
  },
  async getWaliDashboard() {
    await delay(180);
    return { ok: true, data: MOCK_WALI_DASHBOARD };
  },
};
