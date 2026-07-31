import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService, Order } from './item.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="panel">
      <h2>Orders</h2>
      <p>This screen demonstrates navigation to detail views, list rendering, and route parameters.</p>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let order of orders">
            <td>{{ order.id }}</td>
            <td>{{ order.customer }}</td>
            <td>{{ order.total }}</td>
            <td>{{ order.status }}</td>
            <td>{{ order.createdAt }}</td>
            <td><a [routerLink]="['/orders', order.id]">View</a></td>
          </tr>
        </tbody>
      </table>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    "table { width: 100%; border-collapse: collapse; margin-top: 1rem; }",
    "th, td { padding: 0.85rem; text-align: left; border-bottom: 1px solid #e2e8f0; }",
    "thead { background: #f1f5f9; }",
    "a { color: #2563eb; text-decoration: none; }"
  ]
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getOrders().subscribe({
      next: (orders) => (this.orders = orders),
      error: (err) => console.error('Orders load failed', err)
    });
  }
}
