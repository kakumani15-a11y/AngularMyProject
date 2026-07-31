import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Product } from './item.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="panel">
      <h2>Search</h2>
      <p>This screen demonstrates query parameters, dynamic filtering, and HTTP search endpoints.</p>

      <label>
        Search term
        <input [(ngModel)]="term" name="term" placeholder="Search products" />
      </label>
      <button type="button" (click)="search()">Search</button>

      <ul class="search-results">
        <li *ngFor="let product of results">
          {{ product.name }} — {{ product.category }} — {{ product.price | currency:'USD' }}
        </li>
      </ul>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    "label { display: block; margin-bottom: 1rem; font-weight: 600; }",
    "input { width: 100%; padding: 0.65rem 0.75rem; border: 1px solid #cbd5e1; border-radius: 0.5rem; }",
    "button { padding: 0.75rem 1rem; background: #2563eb; color: white; border: none; border-radius: 0.5rem; cursor: pointer; }",
    ".search-results { list-style: none; margin: 1rem 0 0; padding: 0; }",
    ".search-results li { padding: 0.75rem 0; border-bottom: 1px solid #e2e8f0; }"
  ]
})
export class SearchComponent {
  term = '';
  results: Product[] = [];

  constructor(private api: ApiService) {}

  search(): void {
    if (!this.term.trim()) {
      this.results = [];
      return;
    }

    this.api.search(this.term).subscribe({
      next: (products) => (this.results = products),
      error: (err) => console.error('Search failed', err)
    });
  }
}
