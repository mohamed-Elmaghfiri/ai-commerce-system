import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(private http: HttpClient) { }
  apiUrl = 'http://127.0.0.1:8000/api/cart/';

  private getAuthHeaders() {
    const token = sessionStorage.getItem('token');

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`,
      }),
    };

  }

  getCartCount(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}`, this.getAuthHeaders());
  }
}
