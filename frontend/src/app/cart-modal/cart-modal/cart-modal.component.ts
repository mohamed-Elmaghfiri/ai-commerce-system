import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './cart-modal.component.html',
  styleUrl: './cart-modal.component.css'
})
export class CartModalComponent {
 @Input() productId: number | null = null;
  @Input() productName: string = '';
  @Input() productImage: string = '';
  @Input() productPrice: number = 0;
  @Output() closed = new EventEmitter<void>();
  @Output() addedToCart = new EventEmitter<void>();

  quantity = 1;
  loading = false;
  error = '';
  success = '';

  constructor(private http: HttpClient, private cartService: CartService) {}

  updateQty(amount: number): void {
    const newQty = this.quantity + amount;
    if (newQty >= 1) this.quantity = newQty;
  }

  close(): void {
    this.quantity = 1;
    this.error = '';
    this.success = '';
    this.closed.emit();
  }

  addToCart(): void {
    this.error = '';
    this.success = '';
    this.loading = true;

    const token = sessionStorage.getItem('token');  // ← matches your project
    if (!token) {
      this.error = 'Please login to add items to cart.';
      this.loading = false;
      return;
    }

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http
      .post(
        'http://127.0.0.1:8000/api/cart/',
        { product_id: this.productId, quantity: this.quantity },
        { headers }
      )
      .subscribe({
        next: () => {
          this.success = 'Added to cart successfully!';
          this.loading = false;
          this.cartService.loadCart();
          this.addedToCart.emit();
          setTimeout(() => this.close(), 1500);
        },
        error: (err) => {
          this.error =
            err.error?.product_id?.[0] ||
            err.error?.detail ||
            'Something went wrong.';
          this.loading = false;
        },
      });
  }
}
