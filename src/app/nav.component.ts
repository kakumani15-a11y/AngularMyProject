import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="nav-bar">
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Dashboard</a>
      <a routerLink="/items" routerLinkActive="active">Items</a>
      <a routerLink="/products" routerLinkActive="active">Products</a>
      <a routerLink="/orders" routerLinkActive="active">Orders</a>
      <a routerLink="/users" routerLinkActive="active">Users</a>
      <a routerLink="/analytics" routerLinkActive="active">Analytics</a>
      <a routerLink="/settings" routerLinkActive="active">Settings</a>
      <a routerLink="/notifications" routerLinkActive="active">Notifications</a>
      <a routerLink="/search" routerLinkActive="active">Search</a>
      <a routerLink="/reports" routerLinkActive="active">Reports</a>
      <a routerLink="/help" routerLinkActive="active">Help</a>
    </nav>
  `,
  styles: [
    ".nav-bar { display: flex; flex-wrap: wrap; gap: 0.75rem; padding: 1rem; background: #111827; color: #f8fafc; }",
    ".nav-bar a { color: #cbd5e1; text-decoration: none; padding: 0.6rem 0.9rem; border-radius: 0.4rem; }",
    ".nav-bar a.active, .nav-bar a:hover { color: #fff; background: #2563eb; }"
  ]
})
export class AppNavComponent {}
