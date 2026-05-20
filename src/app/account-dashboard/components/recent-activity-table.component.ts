import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivityItem } from '../state/account-dashboard.models';

@Component({
  selector: 'app-recent-activity-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recent-activity-table.component.html',
})
export class RecentActivityTableComponent {
  @Input() activityItems: ActivityItem[] = [];
}
