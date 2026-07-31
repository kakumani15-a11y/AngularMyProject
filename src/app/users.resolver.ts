import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { Observable } from 'rxjs';
import { ApiService, User } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class UsersResolver implements Resolve<User[]> {
  constructor(private apiService: ApiService) {}

  resolve(): Observable<User[]> {
    return this.apiService.getUsers();
  }
}
