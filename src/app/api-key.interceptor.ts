import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class ApiKeyInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const apiKey = 'super-secret-demo-key';
    const securedRequest = req.clone({
      setHeaders: {
        'x-api-key': apiKey
      }
    });

    return next.handle(securedRequest);
  }
}
