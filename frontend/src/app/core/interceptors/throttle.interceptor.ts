// src/app/core/interceptors/throttle.interceptor.ts
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const throttleInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 429) {
        const retryAfter = error.headers.get('Retry-After');
        console.warn(`Rate limited. Retry after ${retryAfter ?? 'some time'}.`);
        alert(`Too many requests. Please wait ${retryAfter ?? 60} seconds.`);
      }
      return throwError(() => error);
    })
  );
};