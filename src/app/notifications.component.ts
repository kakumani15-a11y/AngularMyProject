import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, NotificationItem } from './item.service';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <h2>Notifications</h2>
      <p>This screen demonstrates action handling and inline state updates.</p>

      <ul class="notifications">
        <li *ngFor="let notification of notifications" [class.read]="notification.isRead">
          <div>
            <strong>{{ notification.title }}</strong>
            <p>{{ notification.message }}</p>
            <small>{{ notification.type }}</small>
          </div>
          <button *ngIf="!notification.isRead" type="button" (click)="markRead(notification.id)">Mark read</button>
        </li>
      </ul>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    ".notifications { list-style: none; padding: 0; margin: 0; }",
    ".notifications li { display: flex; justify-content: space-between; align-items: start; gap: 1rem; padding: 0.85rem; border-bottom: 1px solid #e2e8f0; }",
    ".notifications li.read { opacity: 0.65; }",
    "button { padding: 0.55rem 0.85rem; background: #2563eb; color: white; border: none; border-radius: 0.45rem; cursor: pointer; }"
  ]
})
export class NotificationsComponent implements OnInit {
  notifications: NotificationItem[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.api.getNotifications().subscribe({
      next: (notifications) => (this.notifications = notifications),
      error: (err) => console.error('Notifications load failed', err)
    });
  }

  markRead(id: number): void {
    this.api.markNotificationAsRead(id).subscribe({
      next: () => this.loadNotifications(),
      error: (err) => console.error('Mark read failed', err)
    });
  }
}
