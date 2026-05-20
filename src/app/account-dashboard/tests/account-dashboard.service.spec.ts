import { describe, it, expect, vi } from 'vitest';
import { AccountDashboardService } from '../services/account-dashboard.service';
import { firstValueFrom } from 'rxjs';

describe('AccountDashboardService', () => {
  it('should return dashboard data with accounts', async () => {
    const mockHttpClient = {
      get: vi.fn(),
    };

    const service = new AccountDashboardService(
      mockHttpClient as any
    );

    const data = await firstValueFrom(service.getDashboardData());
    expect(data.accounts.length).toBeGreaterThan(0);
    expect(data.accounts[0]).toHaveProperty('id');
    expect(data.accounts[0]).toHaveProperty('name');
    expect(data.accounts[0]).toHaveProperty('balance');
    expect(data.accounts[0]).toHaveProperty('status');
  });

  it('should return activity items', async () => {
    const mockHttpClient = {
      get: vi.fn(),
      post: vi.fn(),
    };

    const service = new AccountDashboardService(
      mockHttpClient as any
    );

    const data = await firstValueFrom(service.getDashboardData());
    expect(data.activityItems.length).toBeGreaterThan(0);
    expect(data.activityItems[0]).toHaveProperty('id');
    expect(data.activityItems[0]).toHaveProperty('description');
    expect(data.activityItems[0]).toHaveProperty('amount');
  });

  it('should include overdue accounts in the data', async () => {
    const mockHttp = { get: vi.fn() };
    const service = new AccountDashboardService(mockHttp as any);

    const data = await firstValueFrom(service.getDashboardData());
    const overdueAccounts = data.accounts.filter(a => a.status === 'Overdue');
    expect(overdueAccounts.length).toBeGreaterThan(0);
  });
});
