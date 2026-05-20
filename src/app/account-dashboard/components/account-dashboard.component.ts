import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Account, ActivityItem } from '../state/account-dashboard.models';
import { LoadDashboard, RefreshDashboard } from '../state/account-dashboard.actions';
import { AccountDashboardService } from '../services/account-dashboard.service';
import { AccountSummaryWidgetComponent } from './account-summary-widget.component';
import { RecentActivityTableComponent } from './recent-activity-table.component';

@Component({
  selector: 'app-account-dashboard',
  standalone: true,
  imports: [CommonModule, AccountSummaryWidgetComponent, RecentActivityTableComponent],
  templateUrl: './account-dashboard.component.html',
})
export class AccountDashboardComponent implements OnInit {
  accounts$!: Observable<Account[]>;
  loading$!: Observable<boolean>;
  error$!: Observable<string | null>;
  overdueCount$!: Observable<number>;

  dashboard$!: Observable<any>;
  summary$!: Observable<any>;
  activity$!: Observable<any>;

  lastUpdated: Date | null = null;
  loading = false;

  constructor(
    private store: Store,
    private dashboardService: AccountDashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    // Load initial data
    this.store.dispatch(new LoadDashboard());


    this.accounts$ = this.store.select(state => state.accountDashboard.accounts);
    this.loading$ = this.store.select(state => state.accountDashboard.loading);
    this.error$ = this.store.select(state => state.accountDashboard.error);


    this.overdueCount$ = this.accounts$.pipe(
      map(accounts => accounts.filter(account => account.status === 'Overdue').length)
    );


    this.store.select(state => state.accountDashboard.lastUpdated)
      .subscribe(lastUpdated => {
        this.lastUpdated = lastUpdated;
      });


    this.dashboard$ = this.dashboardService.getLiveDashboardData();
    this.summary$ = this.dashboardService.getLiveDashboardData().pipe(
      map(data => data.accounts)
    );
    this.activity$ = this.dashboardService.getLiveDashboardData().pipe(
      map(data => data.activityItems)
    );


    this.loading = true;
    setTimeout(() => {
      this.store.dispatch(new RefreshDashboard());
      this.loading = false;
      this.cdr.detectChanges();
    }, 0);
  }
}
