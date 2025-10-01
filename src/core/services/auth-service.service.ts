import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseUrlService } from './base-url.service';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
   private readonly _httpclient = inject(HttpClient);
   private readonly Base = inject(BaseUrlService);

  constructor() { }
  login(data:any):Observable<any>{
return this._httpclient.post(`https://localhost:7094/api/Auth/login`,data);
  }
  register(data:any):Observable<any>{
    return this._httpclient.post(`https://localhost:7094/api/Auth/register`,data);
      }

      refreshToken(): Observable<any> {
  const refreshToken = localStorage.getItem('refreshToken');
  return this._httpclient.post(`https://localhost:7094/api/Auth/refresh-token`, { refreshToken });
}
}
