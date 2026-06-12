import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent implements OnInit {
  wishlistItems: any[] = [];

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.wishlistService.loadWishlist();

    setTimeout(() => {
      this.wishlistItems = this.wishlistService.wishlistItems;
      console.log('Wishlist Items s:', this.wishlistItems);
    }, 300);
  }

  remove(id: number) {
    this.wishlistService.removeFromWishlist(id).subscribe({
      next: () => {
        // remove from UI instantly
        this.wishlistItems = this.wishlistItems.filter(
          (item) => item.wishlistId !== id,
        );

        // update navbar counter
        this.wishlistService.wishlistCount.next(this.wishlistItems.length);

        console.log('Removed successfully');
      },
      error: (err) => {
        console.log('Remove error:', err);
      },
    });
  }

  addToCart(productId: number, wishlistId: number): void {
    const token = sessionStorage.getItem('token');
    if (!token) {
      alert('Please log in to add items to cart.');
      return;
    }

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    const payload = { product_id: productId, quantity: 1 };

    this.http.post('http://127.0.0.1:8000/api/cart/', payload, { headers }).subscribe({
      next: () => {
        this.cartService.loadCart();
        // Remove from wishlist after successful add to cart
        this.remove(wishlistId);
      },
      error: (err) => {
        console.error('Error adding item from wishlist to cart:', err);
      }
    });
  }

  moveAllToBag(): void {
    if (this.wishlistItems.length === 0) return;
    const itemsToMove = [...this.wishlistItems];
    itemsToMove.forEach(item => {
      this.addToCart(item.product.id, item.wishlistId);
    });
  }
}
