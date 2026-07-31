import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AppNavComponent } from './nav.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, AppNavComponent],
  template: `
    <div class="app-shell">
      <header>
        <div>
          <h1>Angular Interview Project</h1>
          <p>Multi-screen demo covering routing, forms, HTTP, guards, resolvers, and API integration.</p>
        </div>
      </header>

      <app-nav></app-nav>

      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [
    ".app-shell { font-family: Arial, sans-serif; color: #111827; min-height: 100vh; background: #f8fafc; }",
    "header { padding: 1.25rem 1rem; background: #1f2937; color: #f8fafc; }",
    "header h1 { margin: 0; font-size: 1.75rem; }",
    "header p { margin: 0.5rem 0 0; opacity: 0.8; }",
    "main { padding: 1rem; }"
  ]
})
export class AppComponent {}
