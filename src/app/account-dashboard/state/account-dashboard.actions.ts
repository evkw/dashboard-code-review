import { DashboardData } from './account-dashboard.models';

export class LoadDashboard {
  static readonly type = '[AccountDashboard] Load Dashboard';
}

export class LoadDashboardSuccess {
  static readonly type = '[AccountDashboard] Load Dashboard Success';
  constructor(public payload: DashboardData) {}
}

export class LoadDashboardFailed {
  static readonly type = '[AccountDashboard] Load Dashboard Failed';
  constructor(public error: string) {}
}

export class RefreshDashboard {
  static readonly type = '[AccountDashboard] Refresh Dashboard';
}
