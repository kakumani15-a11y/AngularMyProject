import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, DashboardStats } from './item.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <h2>Dashboard</h2>
      <p>This screen demonstrates HTTP GET, async data binding, and metrics display.</p>

      <div *ngIf="stats; else loading" class="grid">
        <div class="card" *ngFor="let stat of statCards">
          <strong>{{ stat.label }}</strong>
          <p>{{ stat.value }}</p>
        </div>
      </div>

      <ng-template #loading>
        <p>Loading metrics...</p>
      </ng-template>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    ".grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-top: 1rem; }",
    ".card { padding: 1rem; border: 1px solid #e2e8f0; border-radius: 0.75rem; background: #f8fafc; }"
  ]
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  statCards = [] as Array<{ label: string; value: string | number }>;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getDashboard().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.statCards = [
          { label: 'Items', value: stats.totalItems },
          { label: 'Orders', value: stats.totalOrders },
          { label: 'Users', value: stats.totalUsers },
          { label: 'Open Reports', value: stats.openReports },
          { label: 'Notifications', value: stats.pendingNotifications },
          { label: 'Weekly Revenue', value: stats.weeklyRevenue }
        ];
      },
      error: (error) => {
        console.error('Dashboard load failed', error);
      }
    });
  }
}
