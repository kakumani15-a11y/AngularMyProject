import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService, Order } from './item.service';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="panel">
      <h2>Order Detail</h2>
      <p *ngIf="order; else loading">Order ID: {{ order.id }} — {{ order.status }}</p>

      <ng-template #loading>
        <p>Loading order details...</p>
      </ng-template>

      <article *ngIf="order" class="order-card">
        <div><strong>Customer:</strong> {{ order.customer }}</div>
        <div><strong>Total:</strong> {{ order.total }}</div>
        <div><strong>Date:</strong> {{ order.createdAt }}</div>
        <div><strong>Status:</strong> {{ order.status }}</div>
        <h3>Items</h3>
        <ul>
          <li *ngFor="let item of order.items">{{ item.name }} ({{ item.category }})</li>
        </ul>
      </article>

      <a routerLink="/orders">← Back to orders</a>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    ".order-card { margin: 1rem 0; padding: 1rem; border: 1px solid #e2e8f0; border-radius: 0.75rem; }",
    "a { color: #2563eb; text-decoration: none; }"
  ]
})
export class OrderDetailComponent implements OnInit {
  order: Order | null = null;

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id > 0) {
      this.api.getOrderById(id).subscribe({
        next: (order) => (this.order = order),
        error: (err) => console.error('Failed to load order', err)
      });
    }
  }
}
