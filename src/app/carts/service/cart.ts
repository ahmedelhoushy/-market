import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { baseUrl } from '../../shared/baseUrl/baseUrl';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  constructor(private http: HttpClient) { }

  createNewCart(model:any){
return this.http.post(`${baseUrl}/carts`, model);
  }
}
