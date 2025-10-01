import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductServicesService {
private readonly _httpclient = inject(HttpClient);
  constructor() { }
  getProducts(): Observable<any> {
    const token = localStorage.getItem('token');
   const headers = { Authorization: `Bearer ${token}` };
    return this._httpclient.get('https://localhost:7094/api/Product',{headers});
  }
  getProductDetails(id:number): Observable<any> {
    const token = localStorage.getItem('token');
   const headers = { Authorization: `Bearer ${token}` };
    return this._httpclient.get(`https://localhost:7094/api/Product/${id}`,{headers});
  }
   AddProduct(formData:any): Observable<any> {
    const token = localStorage.getItem('token');
   const headers = { Authorization: `Bearer ${token}` };
    return this._httpclient.post(`https://localhost:7094/api/Product`,formData,{headers});
  }
   deleteProduct(id:number): Observable<any> {
    const token = localStorage.getItem('token');
   const headers = { Authorization: `Bearer ${token}` };
    return this._httpclient.delete(`https://localhost:7094/api/Product/${id}`,{headers});
  }
   UpdateProduct(id:number,formdata:any): Observable<any> {
    const token = localStorage.getItem('token');
   const headers = { Authorization: `Bearer ${token}` };
    return this._httpclient.put(`https://localhost:7094/api/Product/${id}`,formdata,{headers});
  }
}
