import { Injectable } from '@angular/core';
import { State, Action, StateContext } from '@ngxs/store';
import { AccountDashboardStateModel } from './account-dashboard.models';
import { LoadDashboard, LoadDashboardSuccess, LoadDashboardFailed, RefreshDashboard } from './account-dashboard.actions';
import { AccountDashboardService } from '../services/account-dashboard.service';
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

const defaults: AccountDashboardStateModel = {
  accounts: [],
  activityItems: [],
  loading: false,
  error: null,
  lastUpdated: null,
};

@State<AccountDashboardStateModel>({
  name: 'accountDashboard',
  defaults,
})
@Injectable()
export class AccountDashboardState {
  constructor(private dashboardService: AccountDashboardService) {}

  @Action(LoadDashboard)
  loadDashboard(ctx: StateContext<AccountDashboardStateModel>) {
    ctx.patchState({ loading: true, error: null });
    return this.dashboardService.getDashboardData().pipe(
      tap((data) => {
        ctx.dispatch(new LoadDashboardSuccess(data));
      }),
      catchError((err) => {
        ctx.dispatch(new LoadDashboardFailed(err.message || 'Failed to load dashboard'));
        return of();
      })
    );
  }

  @Action(LoadDashboardSuccess)
  loadDashboardSuccess(ctx: StateContext<AccountDashboardStateModel>, action: LoadDashboardSuccess) {
    ctx.patchState({
      accounts: action.payload.accounts,
      activityItems: action.payload.activityItems,
      loading: false,
      lastUpdated: new Date(),
    });
  }

  @Action(LoadDashboardFailed)
  loadDashboardFailed(ctx: StateContext<AccountDashboardStateModel>, action: LoadDashboardFailed) {
    ctx.patchState({
      loading: false,
      error: action.error,
    });
  }

  @Action(RefreshDashboard)
  refreshDashboard(ctx: StateContext<AccountDashboardStateModel>) {
    return ctx.dispatch(new LoadDashboard());
  }
}
