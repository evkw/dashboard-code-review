export type AccountStatus = 'Active' | 'Overdue' | 'Closed';

export interface Account {
  id: string;
  name: string;
  balance: number;
  status: AccountStatus;
  lastActivity: string;
}

export interface ActivityItem {
  id: string;
  date: string;
  description: string;
  amount: number;
  accountId: string;
}

export interface DashboardData {
  accounts: Account[];
  activityItems: ActivityItem[];
}

export interface AccountDashboardStateModel {
  accounts: Account[];
  activityItems: ActivityItem[];
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}
