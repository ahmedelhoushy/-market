import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { baseUrl } from '../../shared/baseUrl/baseUrl';

@Injectable({
  providedIn: 'root'
})
export class Products {
constructor( private http:HttpClient) { }

  getAllProducts() {
return this.http.get(`${baseUrl}/products`);
  }

  // another example using a mock API.....
//     getAllProducts() {
// return this.http.get(' https://fakestoreapi.in/api/products');
//   }
 getProductsById(id:any) {
return this.http.get(`${baseUrl}/products/`+id);
  }

// filter products by category
// getCategory() {
// return this.http.get(`${baseUrl}/products/categories`);
// }
// getProductByCategory(keyWord:string) {
// return this.http.get(`${baseUrl}/products/category/`+keyWord);
// }
}


