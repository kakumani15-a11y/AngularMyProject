import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardStats {
  totalItems: number;
  totalOrders: number;
  totalUsers: number;
  openReports: number;
  pendingNotifications: number;
  weeklyRevenue: string;
}

export interface Item {
  id: number;
  name: string;
  category: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  status: string;
}

export interface Order {
  id: number;
  customer: string;
  total: string;
  status: string;
  createdAt: string;
  items: Item[];
}

export interface User {
  id: number;
  name: string;
  role: string;
  email: string;
  status: string;
}

export interface AnalyticsRecord {
  metric: string;
  value: string;
  trend: string;
}

export interface SettingsModel {
  appName: string;
  allowSettings: boolean;
  adminEmail: string;
  theme: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
}

export interface Report {
  id: number;
  title: string;
  status: string;
  generatedOn: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = 'http://localhost:5289/api';

  constructor(private http: HttpClient) {}

  getDashboard(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.baseUrl}/dashboard`);
  }

  getItems(): Observable<Item[]> {
    return this.http.get<Item[]>(`${this.baseUrl}/items`);
  }

  addItem(item: { name: string; category: string }): Observable<Item> {
    return this.http.post<Item>(`${this.baseUrl}/items`, item);
  }

  deleteItem(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/items/${id}`);
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products`);
  }

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}/orders`);
  }

  getOrderById(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/orders/${id}`);
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/users`);
  }

  getAnalytics(): Observable<AnalyticsRecord[]> {
    return this.http.get<AnalyticsRecord[]>(`${this.baseUrl}/analytics`);
  }

  getSettings(): Observable<SettingsModel> {
    return this.http.get<SettingsModel>(`${this.baseUrl}/settings`);
  }

  updateSettings(settings: SettingsModel): Observable<SettingsModel> {
    return this.http.put<SettingsModel>(`${this.baseUrl}/settings`, settings);
  }

  getNotifications(): Observable<NotificationItem[]> {
    return this.http.get<NotificationItem[]>(`${this.baseUrl}/notifications`);
  }

  markNotificationAsRead(id: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/notifications/${id}/read`, {});
  }

  search(term: string): Observable<Product[]> {
    const params = new HttpParams().set('term', term.trim());
    return this.http.get<Product[]>(`${this.baseUrl}/search`, { params });
  }

  getReports(): Observable<Report[]> {
    return this.http.get<Report[]>(`${this.baseUrl}/reports`);
  }
}
