import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngxs/store';
import { Account } from '../state/account-dashboard.models';
import { RefreshDashboard } from '../state/account-dashboard.actions';

@Component({
  selector: 'app-account-summary-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './account-summary-widget.component.html',
})
export class AccountSummaryWidgetComponent {
  @Input() accounts: Account[] = [];

  constructor(private store: Store) {}

  get overdueAccounts(): Account[] {
    return this.accounts.filter(account => account.status === 'Overdue');
  }

  get totalBalance(): number {
    return this.accounts.reduce((sum, account) => sum + account.balance, 0);
  }

  refresh(): void {
    this.store.dispatch(new RefreshDashboard());
  }
}
