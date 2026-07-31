import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, SettingsModel } from './item.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="panel">
      <h2>Settings</h2>
      <p>This screen covers forms, two-way binding, and save operations.</p>

      <form *ngIf="settings" (ngSubmit)="save()" class="settings-form">
        <label>
          App name
          <input [(ngModel)]="settings.appName" name="appName" />
        </label>
        <label>
          Admin email
          <input [(ngModel)]="settings.adminEmail" name="adminEmail" />
        </label>
        <label>
          Theme
          <select [(ngModel)]="settings.theme" name="theme">
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
        <label>
          Allow settings
          <input type="checkbox" [(ngModel)]="settings.allowSettings" name="allowSettings" />
        </label>

        <button type="submit">Save settings</button>
      </form>

      <p *ngIf="saved">Settings saved successfully.</p>
    </section>
  `,
  styles: [
    ".panel { padding: 1rem; background: #ffffff; border-radius: 0.75rem; box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08); }",
    ".settings-form { display: grid; gap: 0.75rem; }",
    "label { display: grid; gap: 0.25rem; font-weight: 600; }",
    "input, select { padding: 0.65rem 0.75rem; border: 1px solid #cbd5e1; border-radius: 0.5rem; }",
    "button { width: fit-content; padding: 0.75rem 1rem; background: #2563eb; color: white; border: none; border-radius: 0.5rem; }"
  ]
})
export class SettingsComponent implements OnInit {
  settings: SettingsModel | null = null;
  saved = false;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getSettings().subscribe({
      next: (settings) => (this.settings = settings),
      error: (err) => console.error('Settings load failed', err)
    });
  }

  save(): void {
    if (!this.settings) {
      return;
    }

    this.api.updateSettings(this.settings).subscribe({
      next: () => {
        this.saved = true;
        setTimeout(() => (this.saved = false), 2500);
      },
      error: (err) => console.error('Settings save failed', err)
    });
  }
}
