import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Item } from './item.service';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="panel">
      <h2>Items</h2>
      <p>CRUD operations are implemented through the API, showing forms, lists, and event binding.</p>

      <form (ngSubmit)="addItem()" class="grid-form">
        <label>
          Name
          <input [(ngModel)]="newName" name="name" required />
        </label>

        <label>
          Category
          <input [(ngModel)]="newCategory" name="category" required />
        </label>

        <button type="submit">Add Item</button>
      </form>

      <ul class="item-list">
        <li *ngFor="let item of items">
          <span>{{ item.name }} <small>({{ item.category }})</small></span>
          <button type="button" (click)="removeItem(item.id)">Delete</button>
        </li>
      </ul>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    ".grid-form { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto; gap: 0.75rem; margin-bottom: 1rem; }",
    "label { display: grid; gap: 0.25rem; font-weight: 600; }",
    "input { padding: 0.65rem 0.75rem; border: 1px solid #cbd5e1; border-radius: 0.5rem; }",
    "button { padding: 0.75rem 1rem; background: #2563eb; color: white; border: none; border-radius: 0.5rem; cursor: pointer; }",
    ".item-list { list-style: none; padding: 0; margin: 0; }",
    ".item-list li { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; border-bottom: 1px solid #e2e8f0; }"
  ]
})
export class ItemsComponent implements OnInit {
  items: Item[] = [];
  newName = '';
  newCategory = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.api.getItems().subscribe({
      next: (items) => (this.items = items),
      error: (err) => console.error('Failed to load items', err)
    });
  }

  addItem(): void {
    if (!this.newName.trim() || !this.newCategory.trim()) {
      return;
    }

    this.api.addItem({ name: this.newName.trim(), category: this.newCategory.trim() }).subscribe({
      next: () => {
        this.newName = '';
        this.newCategory = '';
        this.loadItems();
      },
      error: (err) => console.error('Failed to add item', err)
    });
  }

  removeItem(id: number): void {
    this.api.deleteItem(id).subscribe({
      next: () => this.loadItems(),
      error: (err) => console.error('Failed to remove item', err)
    });
  }
}
