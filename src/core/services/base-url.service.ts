import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BaseUrlService {
 baseUrl:string="https://localhost:7094"
  constructor() { }
 
}
