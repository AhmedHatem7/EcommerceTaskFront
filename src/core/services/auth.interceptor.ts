import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthServiceService } from './auth-service.service';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthServiceService);
  

  if (req.url.includes('/refresh-token')) {
    return next(req);
  }
  
  const token = localStorage.getItem('token');

  let authReq = req;
  if (token) {
    authReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
  }

  return next(authReq).pipe(
    catchError((error: any) => {
      if (error.status === 401) {
        return authService.refreshToken().pipe(
          switchMap((res: any) => {
            localStorage.setItem('token', res.token);
            localStorage.setItem('refreshToken', res.refreshToken);
            localStorage.setItem('expiresOn', res.expiresOn);

            const newReq = req.clone({
              headers: req.headers.set('Authorization', `Bearer ${res.token}`)
            });
            return next(newReq);
          }),
          catchError(err => {
            localStorage.clear();
            location.href = '/login';
            return throwError(() => err);
          })
        );
      }
      return throwError(() => error);
    })
  );
};