import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

interface CartItem {
  id: number;
  product_name: string;
  product_image: string;
  product_price: string;
  discount_price: string | null;
  quantity: number;
  subtotal: string;
}

interface Cart {
  items: CartItem[];
  total: string;
}

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {
  private readonly API = 'http://127.0.0.1:8000/api';
  private readonly BASE = 'http://127.0.0.1:8000';

  cart: Cart | null = null;
  loading = true;
  placing = false;
  error = '';

  showSuccessModal = false;
  placedOrderId: number | null = null;

  couponCode = '';
  couponMessage = '';
  couponSuccess = false;

  // form
  form = {
    full_name: '',
    phone: '',
    address: '',
    city: '',
    country: '',
  };

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  private get headers(): HttpHeaders {
    const token = sessionStorage.getItem('token') ?? '';
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.loading = true;
    this.http
      .get<Cart>(`${this.API}/cart/`, { headers: this.headers })
      .subscribe({
        next: (data) => {
          this.cart = data;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        },
      });
  }

  get subtotal(): number {
    if (!this.cart) return 0;
    return this.cart.items.reduce((sum, item) => sum + +item.subtotal, 0);
  }

  get finalTotal(): number {
    return this.subtotal;
  }

  getImageUrl(path: string | null): string {
    if (!path) return 'assets/images/placeholder.png';
    if (path.startsWith('http')) return path;
    return `${this.BASE}${path}`;
  }

  fmt(v: string | number): string {
    const n = +v;
    return `${n % 1 === 0 ? n : n.toFixed(2)} DH`;
  }

  placeOrder(): void {
    this.error = '';

    // validate form
    if (!this.form.full_name.trim()) {
      this.error = 'Full name is required.';
      return;
    }
    if (!this.form.phone.trim()) {
      this.error = 'Phone is required.';
      return;
    }
    if (!this.form.address.trim()) {
      this.error = 'Address is required.';
      return;
    }
    if (!this.form.city.trim()) {
      this.error = 'City is required.';
      return;
    }
    if (!this.form.country.trim()) {
      this.error = 'Country is required.';
      return;
    }

    this.placing = true;

    this.http
      .post(`${this.API}/orders/place/`, this.form, { headers: this.headers })
      .subscribe({
        next: (order: any) => {
          this.placing = false;
          this.placedOrderId = order.id;
          this.showSuccessModal = true;
        },
        error: (err) => {
          this.placing = false;
          this.error = err.error?.detail || 'Failed to place order. Try again.';
        },
      });
  }
}
