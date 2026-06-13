import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import CartItem from '../../interfaces/CartItem';
import Cart from '../../interfaces/Cart';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

// ── Component ─────────────────────────────────────────────────────────────────

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {
  private readonly API = 'http://127.0.0.1:8000/api';
  private readonly BASE = 'http://127.0.0.1:8000';

  cart: Cart | null = null;
  loading = true;
  error: string | null = null;
  clearingCart = false;

  couponCode = '';
  couponMessage = '';
  couponSuccess = false;

  toast: { msg: string; ok: boolean } | null = null;
  private _toastTimer: any;

  constructor(private http: HttpClient, private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  private get headers(): HttpHeaders {
    const token = sessionStorage.getItem('token') ?? '';
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  loadCart(): void {
    this.loading = true;
    this.error = null;
    this.http
      .get<Cart>(`${this.API}/cart/`, { headers: this.headers })
      .subscribe({
        next: (data) => {
          data.items.forEach((item) => {
            item._pendingQty = item.quantity;
            item._updating = false;
            item._removing = false;
          });
          this.cart = data;
          this.loading = false;
          this.cartService.cartCount.next(data.total_items);
        },
        error: () => {
          this.error = 'Could not load cart. Is the server running?';
          this.loading = false;
        },
      });
  }

  patchQuantity(item: CartItem, newQty: number): void {
    if (newQty < 1 || newQty === item.quantity || item._updating) return;
    item._updating = true;
    this.http
      .patch(
        `${this.API}/cart/items/${item.id}/`,
        { quantity: newQty },
        { headers: this.headers },
      )
      .subscribe({
        next: () => {
          item.quantity = newQty;
          item._pendingQty = newQty;
          item._updating = false;
          this.loadCart();
          this.notify('Quantity updated', true);
        },
        error: () => {
          item._pendingQty = item.quantity;
          item._updating = false;
          this.notify('Failed to update quantity', false);
        },
      });
  }

  increment(item: CartItem): void {
    item._pendingQty = item.quantity + 1;
    this.patchQuantity(item, item._pendingQty);
  }

  decrement(item: CartItem): void {
    if (item.quantity <= 1) return;
    item._pendingQty = item.quantity - 1;
    this.patchQuantity(item, item._pendingQty);
  }

  removeItem(item: CartItem): void {
    item._removing = true;
    this.http
      .delete(`${this.API}/cart/items/${item.id}/`, { headers: this.headers })
      .subscribe({
        next: () => {
          this.loadCart();
          this.notify('Item removed', true);
        },
        error: () => {
          item._removing = false;
          this.notify('Could not remove item', false);
        },
      });
  }

  clearCart(): void {
    if (!confirm('Remove all items from your cart?')) return;
    this.clearingCart = true;
    this.http.delete(`${this.API}/cart/`, { headers: this.headers }).subscribe({
      next: () => {
        this.clearingCart = false;
        this.loadCart();
        this.notify('Cart cleared', true);
      },
      error: () => {
        this.clearingCart = false;
        this.notify('Could not clear cart', false);
      },
    });
  }

  // ── Computed totals from cart.total ──────────────────────────────────────
  get subtotal(): number {
    if (!this.cart) return 0;
    return this.cart.items.reduce(
      (sum, item) => sum + +item.product_price * item.quantity,
      0,
    );
  }

  get totalDiscount(): number {
    if (!this.cart) return 0;
    return this.cart.items.reduce((sum, item) => {
      if (item.discount_price) {
        return (
          sum + (+item.product_price - +item.discount_price) * item.quantity
        );
      }
      return sum;
    }, 0);
  }

  get finalPrice(): number {
    return +this.subtotal - +this.totalDiscount;
  }

  fmt(v: string | number): string {
    const n = +v;
    return `${n % 1 === 0 ? n : n.toFixed(2)} DH`;
  }

  padQty(n: number): string {
    return n.toString().padStart(2, '0');
  }

  trackById(_: number, item: CartItem): number {
    return item.id;
  }

  getImageUrl(path: string | null): string {
    if (!path) return 'assets/images/placeholder.png';
    if (path.startsWith('http')) return path;
    return `${this.BASE}${path}`;
  }

  private notify(msg: string, ok: boolean): void {
    clearTimeout(this._toastTimer);
    this.toast = { msg, ok };
    this._toastTimer = setTimeout(() => (this.toast = null), 3000);
  }
}
