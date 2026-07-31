import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Report } from './item.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <h2>Reports</h2>
      <p>This screen shows report listing and static metadata from an API endpoint.</p>

      <ol>
        <li *ngFor="let report of reports">
          <strong>{{ report.title }}</strong> — {{ report.status }} ({{ report.generatedOn }})
        </li>
      </ol>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    "ol { margin: 1rem 0 0; padding-left: 1.25rem; }",
    "li { margin-bottom: 0.85rem; }"
  ]
})
export class ReportsComponent implements OnInit {
  reports: Report[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getReports().subscribe({
      next: (reports) => (this.reports = reports),
      error: (err) => console.error('Reports load failed', err)
    });
  }
}
