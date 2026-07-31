import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { ItemsComponent } from './items.component';
import { ProductsComponent } from './products.component';
import { OrdersComponent } from './orders.component';
import { OrderDetailComponent } from './order-detail.component';
import { UsersComponent } from './users.component';
import { AnalyticsComponent } from './analytics.component';
import { SettingsComponent } from './settings.component';
import { NotificationsComponent } from './notifications.component';
import { SearchComponent } from './search.component';
import { ReportsComponent } from './reports.component';
import { HelpComponent } from './help.component';
import { AuthGuard } from './auth.guard';
import { UsersResolver } from './users.resolver';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'items', component: ItemsComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'orders', component: OrdersComponent },
  { path: 'orders/:id', component: OrderDetailComponent },
  { path: 'users', component: UsersComponent, resolve: { users: UsersResolver } },
  { path: 'analytics', component: AnalyticsComponent },
  { path: 'settings', component: SettingsComponent, canActivate: [AuthGuard] },
  { path: 'notifications', component: NotificationsComponent },
  { path: 'search', component: SearchComponent },
  { path: 'reports', component: ReportsComponent },
  { path: 'help', component: HelpComponent },
  { path: '**', redirectTo: '' }
];

