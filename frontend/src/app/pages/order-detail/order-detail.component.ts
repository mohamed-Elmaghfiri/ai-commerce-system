import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface OrderItem {
  id: number;
  product_name: string;
  product_image: string;
  unit_price: string;
  quantity: number;
  subtotal: string;
}

interface Order {
  id: number;
  status: string;
  status_display: string;
  full_name: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  total: string;
  items: OrderItem[];
  created_at: string;
}

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-detail.component.html',
})
export class OrderDetailComponent implements OnInit {
  private readonly API = 'http://127.0.0.1:8000/api';
  private readonly BASE = 'http://127.0.0.1:8000';

  order: Order | null = null;
  loading = true;
  error = '';
  cancelling = false;
  cancelError = '';
  cancelSuccess = '';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
  ) {}

  private get headers(): HttpHeaders {
    const token = sessionStorage.getItem('token') ?? '';
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.loadOrder(id);
  }

  loadOrder(id: string | null): void {
    if (!id) {
      this.error = 'Order not found.';
      this.loading = false;
      return;
    }
    this.loading = true;
    this.http
      .get<Order>(`${this.API}/orders/${id}/`, { headers: this.headers })
      .subscribe({
        next: (data) => {
          this.order = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Could not load order.';
          this.loading = false;
        },
      });
  }

  cancelOrder(): void {
    if (!this.order) return;
    if (!confirm('Are you sure you want to cancel this order?')) return;
    this.cancelling = true;
    this.cancelError = '';
    this.http
      .post(
        `${this.API}/orders/${this.order.id}/cancel/`,
        {},
        { headers: this.headers },
      )
      .subscribe({
        next: (data: any) => {
          this.order = data;
          this.cancelling = false;
          this.cancelSuccess = 'Order cancelled successfully.';
        },
        error: (err) => {
          this.cancelling = false;
          this.cancelError = err.error?.error || 'Could not cancel order.';
        },
      });
  }

  getStatusColor(status: string): string {
    const colors: any = {
      pending: 'bg-yellow-100 text-yellow-700',
      shipped: 'bg-blue-100 text-blue-700',
      delivered: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-600',
    };
    return colors[status] || 'bg-gray-100 text-gray-600';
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

  isStepCompleted(currentStatus: string, stepKey: string): boolean {
    const steps = ['pending', 'shipped', 'delivered'];
    const currentIndex = steps.indexOf(currentStatus);
    const stepIndex = steps.indexOf(stepKey);
    return currentIndex > stepIndex;
  }
}
