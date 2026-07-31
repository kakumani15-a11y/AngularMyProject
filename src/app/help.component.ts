import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-help',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <h2>Help</h2>
      <p>This is the fallback and guidance screen for your interview demo application.</p>
      <p>Implemented Angular features:</p>
      <ul>
        <li>Standalone components</li>
        <li>Router navigation and guards</li>
        <li>Route resolver</li>
        <li>HTTP client with interceptor for API key</li>
        <li>Forms, validation, and two-way binding</li>
        <li>Async HTTP response handling</li>
        <li>Template loops, conditionals, pipes, and styles</li>
      </ul>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    "ul { padding-left: 1.25rem; }"
  ]
})
export class HelpComponent {}
