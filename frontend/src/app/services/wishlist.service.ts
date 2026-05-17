import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  private apiUrl = 'http://localhost:8000/api/wishlist/';

  // wishlist counter
  wishlistCount = new BehaviorSubject<number>(0);

  // store product ids
  wishlistItems: number[] = [];

  constructor(private http: HttpClient) {}

  // JWT headers
  private getAuthHeaders() {
    const token = sessionStorage.getItem('token');

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`,
      }),
    };
  }

  // load wishlist from backend
  loadWishlist() {
    this.http.get<any[]>(this.apiUrl, this.getAuthHeaders()).subscribe({
      next: (res) => {
        // store only product ids
        this.wishlistItems = res.map((item) => item.product.id);

        // update navbar counter
        this.wishlistCount.next(this.wishlistItems.length);

        console.log('Wishlist loaded:', res);
      },
      error: (err) => {
        console.log('Wishlist load error:', err);
      },
    });
  }



  // add product to wishlist
  addToWishlist(productId: number) {
    return this.http.post(
      this.apiUrl,
      {
        product: productId,
        user: sessionStorage.getItem('userId'),
      },
      this.getAuthHeaders(),
    );
  }

  // remove wishlist item
  removeFromWishlist(wishlistId: number) {
    return this.http.delete(
      `${this.apiUrl}${wishlistId}/`,
      this.getAuthHeaders(),
    );
  }

  // check if product already exists
  isInWishlist(productId: number): boolean {
    return this.wishlistItems.includes(productId);
  }

  // toggle wishlist
  toggleWishlist(productId: number) {
    if (this.isInWishlist(productId)) {
      // remove locally
      this.wishlistItems = this.wishlistItems.filter((id) => id !== productId);

      this.wishlistCount.next(this.wishlistItems.length);
    } else {
      // add locally
      this.wishlistItems.push(productId);

      this.wishlistCount.next(this.wishlistItems.length);
    }
  }
}
