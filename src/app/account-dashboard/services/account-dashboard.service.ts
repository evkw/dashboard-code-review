import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timer, interval, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { DashboardData, Account, ActivityItem } from '../state/account-dashboard.models';

const MOCK_ACCOUNTS: Account[] = [
  { id: 'ACC-001', name: 'Operating Account', balance: 124750.0, status: 'Active', lastActivity: '2026-05-19' },
  { id: 'ACC-002', name: 'Payroll Account', balance: 89200.5, status: 'Active', lastActivity: '2026-05-18' },
  { id: 'ACC-003', name: 'Tax Reserve', balance: 45000.0, status: 'Overdue', lastActivity: '2026-04-30' },
  { id: 'ACC-004', name: 'Vendor Payments', balance: -3200.75, status: 'Overdue', lastActivity: '2026-05-01' },
  { id: 'ACC-005', name: 'Savings Account', balance: 250000.0, status: 'Active', lastActivity: '2026-05-15' },
  { id: 'ACC-006', name: 'Archived Fund', balance: 0, status: 'Closed', lastActivity: '2025-12-31' },
];

const MOCK_ACTIVITY: ActivityItem[] = [
  { id: 'TXN-101', date: '2026-05-19', description: 'Wire transfer - Acme Corp', amount: -15000.0, accountId: 'ACC-001' },
  { id: 'TXN-102', date: '2026-05-19', description: 'Invoice payment received', amount: 8400.0, accountId: 'ACC-001' },
  { id: 'TXN-103', date: '2026-05-18', description: 'Payroll batch #2026-20', amount: -42300.0, accountId: 'ACC-002' },
  { id: 'TXN-104', date: '2026-05-17', description: 'Tax penalty - late filing', amount: -1250.0, accountId: 'ACC-003' },
  { id: 'TXN-105', date: '2026-05-17', description: 'Vendor invoice - OfficeSupply Co', amount: -870.25, accountId: 'ACC-004' },
  { id: 'TXN-106', date: '2026-05-16', description: 'Interest credit', amount: 312.5, accountId: 'ACC-005' },
  { id: 'TXN-107', date: '2026-05-15', description: 'Transfer to savings', amount: 10000.0, accountId: 'ACC-005' },
  { id: 'TXN-108', date: '2026-05-15', description: 'Client payment - GlobalTech', amount: 22500.0, accountId: 'ACC-001' },
];

@Injectable({ providedIn: 'root' })
export class AccountDashboardService {
  constructor(private http: HttpClient) {}

  getDashboardData(): Observable<any> {
    return timer(800).pipe(
      map(() => ({
        accounts: [...MOCK_ACCOUNTS],
        activityItems: [...MOCK_ACTIVITY],
      })),
      catchError(() => of({ accounts: [], activityItems: [] }))
    );
  }

  getLiveDashboardData(): Observable<DashboardData> {
    return interval(5000).pipe(
      map(() => {
        const jitter = (Math.random() - 0.5) * 1000;
        return {
          accounts: MOCK_ACCOUNTS.map(acc => ({
            ...acc,
            balance: acc.balance + jitter,
          })),
          activityItems: [...MOCK_ACTIVITY],
        };
      }),
      catchError(() => of({ accounts: [], activityItems: [] }))
    );
  }
}
