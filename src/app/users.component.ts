import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService, User } from './item.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <h2>Users</h2>
      <p>This view uses route resolvers and declarative template rendering.</p>

      <ul>
        <li *ngFor="let user of users">
          <strong>{{ user.name }}</strong> — {{ user.role }}
          <div>{{ user.email }} • {{ user.status }}</div>
        </li>
      </ul>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    "ul { list-style: none; padding: 0; margin: 0; }",
    "li { padding: 0.85rem 0; border-bottom: 1px solid #e2e8f0; }"
  ]
})
export class UsersComponent implements OnInit {
  users: User[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const data = this.route.snapshot.data['users'];
    if (Array.isArray(data)) {
      this.users = data;
    }
  }
}
