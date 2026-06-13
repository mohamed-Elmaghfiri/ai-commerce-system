import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import Cart from '../interfaces/Cart';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl = 'http://127.0.0.1:8000/api/cart/';

  cartCount = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient) {}

  private getAuthHeaders() {
    const token = sessionStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`,
      }),
    };
  }

  loadCart() {
    const token = sessionStorage.getItem('token');
    if (!token) {
      this.cartCount.next(0);
      return;
    }

    this.http.get<Cart>(this.apiUrl, this.getAuthHeaders()).subscribe({
      next: (res) => {
        if (res && typeof res.total_items === 'number') {
          this.cartCount.next(res.total_items);
        } else if (res && res.items) {
          const count = res.items.reduce((sum, item) => sum + item.quantity, 0);
          this.cartCount.next(count);
        } else {
          this.cartCount.next(0);
        }
      },
      error: (err) => {
        console.error('Cart load error:', err);
        this.cartCount.next(0);
      },
    });
  }

  getCartCount() {
    return this.cartCount.asObservable();
  }
}

