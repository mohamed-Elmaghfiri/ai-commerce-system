import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import CartItem from '../../interfaces/CartItem';
import Cart from '../../interfaces/Cart';

// ── Component ─────────────────────────────────────────────────────────────────

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {
  private readonly API   = 'http://127.0.0.1:8000/api';
  private readonly MEDIA = 'http://127.0.0.1:8000/uploads/';

  // State
  cart: Cart | null = null;
  loading = true;
  error: string | null = null;
  clearingCart = false;

  // Coupon
  couponCode = '';
  couponMessage = '';
  couponSuccess = false;

  // Toast
  toast: { msg: string; ok: boolean } | null = null;
  private _toastTimer: any;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCart();
  }

  // ── Auth header ───────────────────────────────────────────────────────────

  private get headers(): HttpHeaders {
    const token = sessionStorage.getItem('token') ?? '';
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // ── API ───────────────────────────────────────────────────────────────────

  loadCart(): void {
    this.loading = true;
    this.error = null;
    this.http.get<Cart>(`${this.API}/cart/`, { headers: this.headers }).subscribe({
      next: (data) => {
        this.cart = data;
        // Hydrate local UI fields
        data.items.forEach((item) => {
          item._pendingQty = item.quantity;
          item._updating = false;
          item._removing = false;
        });
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load cart. Is the server running?';
        this.loading = false;
      },
    });
  }

  // PATCH /api/cart/items/:id/
  patchQuantity(item: CartItem, newQty: number): void {
    if (newQty < 1 || newQty === item.quantity || item._updating) return;
    item._updating = true;
    this.http
      .patch<CartItem>(`${this.API}/cart/items/${item.id}/`, { quantity: newQty }, { headers: this.headers })
      .subscribe({
        next: () => {
          item.quantity = newQty;
          item._pendingQty = newQty;
          item._updating = false;
          this.loadCart();                     // refresh totals
          this.notify('Quantity updated', true);
        },
        error: () => {
          item._pendingQty = item.quantity;    // revert spinner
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

  // DELETE /api/cart/items/:id/
  removeItem(item: CartItem): void {
    item._removing = true;
    this.http.delete(`${this.API}/cart/items/${item.id}/`, { headers: this.headers }).subscribe({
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

  // DELETE /api/cart/  (clear all)
  clearCart(): void {
    if (!confirm('Remove all items from your cart?')) return;
    this.clearingCart = true;
    this.http
      .delete(`${this.API}/cart/`, { headers: this.headers, body: { confirm: true } })
      .subscribe({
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

  applyCoupon(): void {
    this.couponMessage = '';
    if (!this.couponCode.trim()) {
      this.couponMessage = 'Please enter a coupon code.';
      this.couponSuccess = false;
      return;
    }
    // Wire your coupon endpoint here
    this.couponMessage = `Coupon "${this.couponCode}" applied!`;
    this.couponSuccess = true;
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  get subtotal(): number { return this.cart ? +this.cart.total_price : 0; }
  get totalDiscount(): number { return this.cart ? +this.cart.total_discount : 0; }
  get finalPrice(): number { return this.cart ? +this.cart.final_price : 0; }

  fmt(v: string | number): string {
    const n = +v;
    return `$${n % 1 === 0 ? n : n.toFixed(2)}`;
  }

  padQty(n: number): string {
    return n.toString().padStart(2, '0');
  }

  trackById(_: number, item: CartItem): number { return item.id; }

  getImageUrl(path: string | null): string | null {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `${this.MEDIA}${path}`;
  }

  private notify(msg: string, ok: boolean): void {
    clearTimeout(this._toastTimer);
    this.toast = { msg, ok };
    this._toastTimer = setTimeout(() => (this.toast = null), 3000);
  }
}