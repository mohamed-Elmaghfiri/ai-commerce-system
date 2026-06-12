import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistCountService {
  apiUrl = 'http://127.0.0.1:8000/api/products/';
  constructor(private http: HttpClient) { }

  getWishlistCount(productId: number): Observable<any> {

    // 1. Get token from sessionStorage
    const token = sessionStorage.getItem('token');

    // 2. Create headers
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    // 3. Send request with token
    return this.http.get(`${this.apiUrl}${productId}/wishlist/count/`, { headers });
  }
}
