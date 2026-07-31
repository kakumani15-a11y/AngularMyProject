import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Product } from './item.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="panel">
      <h2>Products</h2>
      <p>This screen covers list rendering, styling, and client-side filtering.</p>

      <label class="search-box">
        Search products
        <input [(ngModel)]="filter" (input)="applyFilter()" placeholder="Enter product name" />
      </label>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let product of filteredProducts">
            <td>{{ product.name }}</td>
            <td>{{ product.category }}</td>
            <td>{{ product.price | currency:'USD' }}</td>
            <td>{{ product.status }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    ".search-box { display: block; margin-bottom: 1rem; }",
    "input { width: 100%; padding: 0.65rem 0.75rem; border: 1px solid #cbd5e1; border-radius: 0.5rem; }",
    "table { width: 100%; border-collapse: collapse; }",
    "th, td { padding: 0.85rem; text-align: left; border-bottom: 1px solid #e2e8f0; }",
    "thead { background: #f1f5f9; }"
  ]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  filter = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = products;
      },
      error: (err) => console.error('Failed to load products', err)
    });
  }

  applyFilter(): void {
    const term = this.filter.trim().toLowerCase();
    this.filteredProducts = term
      ? this.products.filter((product) => product.name.toLowerCase().includes(term) || product.category.toLowerCase().includes(term))
      : [...this.products];
  }
}
