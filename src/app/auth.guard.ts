import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { catchError, map, Observable, of } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private apiService: ApiService, private router: Router) {}

  canActivate(): Observable<boolean> {
    return this.apiService.getSettings().pipe(
      map((settings) => {
        if (settings.allowSettings) {
          return true;
        }

        this.router.navigate(['/help']);
        return false;
      }),
      catchError(() => {
        this.router.navigate(['/help']);
        return of(false);
      })
    );
  }
}
