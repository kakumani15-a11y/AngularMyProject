import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, AnalyticsRecord } from './item.service';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <h2>Analytics</h2>
      <p>This screen demonstrates HTTP mapping, list pipes, and simple chart-style metrics.</p>

      <ul class="metrics">
        <li *ngFor="let record of analytics">
          <strong>{{ record.metric }}</strong>
          <span>{{ record.value }}</span>
          <small>{{ record.trend }}</small>
        </li>
      </ul>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    ".metrics { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.75rem; }",
    ".metrics li { padding: 0.85rem; border: 1px solid #e2e8f0; border-radius: 0.75rem; display: grid; grid-template-columns: 1fr auto; gap: 0.5rem; }",
    ".metrics small { color: #64748b; }"
  ]
})
export class AnalyticsComponent implements OnInit {
  analytics: AnalyticsRecord[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getAnalytics().subscribe({
      next: (records) => (this.analytics = records),
      error: (err) => console.error('Analytics load failed', err)
    });
  }
}
