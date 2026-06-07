import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import Order from '../../interfaces/Order';
import { AsideComponent } from '../../components/aside/aside.component';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink,AsideComponent],
  templateUrl: './admin-orders.component.html',
})
export class AdminOrdersComponent implements OnInit {
  private readonly API = 'http://127.0.0.1:8000/api';

  orders: Order[] = [];
  filteredOrders: Order[] = [];
  loading = true;
  error = '';

  // filter
  activeFilter = 'all';
  searchQuery = '';

  // modal
  showModal = false;
  selectedOrder: Order | null = null;
  newStatus = '';
  updating = false;
  updateError = '';

  // counts
  counts: any = {
    all: 0,
    delivered: 0,
    shipped: 0,
    pending: 0,
    cancelled: 0,
  };

  constructor(private http: HttpClient) {}

  private get headers(): HttpHeaders {
    const token = sessionStorage.getItem('token') ?? '';
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.http
      .get<Order[]>(`${this.API}/orders/all/`, { headers: this.headers })
      .subscribe({
        next: (data) => {
          this.orders = data;
          this.calculateCounts();
          this.applyFilter();
          this.loading = false;
        },
        error: () => {
          this.error = 'Could not load orders.';
          this.loading = false;
        },
      });
  }

  calculateCounts(): void {
    this.counts.all       = this.orders.length;
    this.counts.delivered = this.orders.filter(o => o.status === 'delivered').length;
    this.counts.shipped   = this.orders.filter(o => o.status === 'shipped').length;
    this.counts.pending   = this.orders.filter(o => o.status === 'pending').length;
    this.counts.cancelled = this.orders.filter(o => o.status === 'cancelled').length;
  }

  applyFilter(): void {
    let result = this.orders;

    if (this.activeFilter !== 'all') {
      result = result.filter(o => o.status === this.activeFilter);
    }

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(o =>
        o.full_name.toLowerCase().includes(q) ||
        o.id.toString().includes(q) ||
        o.city.toLowerCase().includes(q)
      );
    }

    this.filteredOrders = result;
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
    this.applyFilter();
  }

  onSearch(): void {
    this.applyFilter();
  }

  openModal(order: Order): void {
    this.selectedOrder = order;
    this.newStatus = order.status;
    this.updateError = '';
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedOrder = null;
    this.updateError = '';
  }

  updateOrder(): void {
    if (!this.selectedOrder) return;
    this.updating = true;
    this.updateError = '';

    this.http
      .patch(
        `${this.API}/orders/${this.selectedOrder.id}/update/`,
        { status: this.newStatus },
        { headers: this.headers }
      )
      .subscribe({
        next: (updated: any) => {
          const index = this.orders.findIndex(o => o.id === updated.id);
          if (index !== -1) this.orders[index] = updated;
          this.calculateCounts();
          this.applyFilter();
          this.updating = false;
          this.closeModal();
        },
        error: (err) => {
          this.updating = false;
          window.location.reload();
        },
      });
  }

  deleteOrder(order: Order): void {
    if (!confirm(`Delete order #ORD-${order.id}?`)) return;
    this.http
      .delete(`${this.API}/orders/${order.id}/`, { headers: this.headers })
      .subscribe({
        next: () => {
          this.orders = this.orders.filter(o => o.id !== order.id);
          this.calculateCounts();
          this.applyFilter();
        },
        error: () => alert('Could not delete order.'),
      });
  }

  getStatusStyle(status: string): string {
    const styles: any = {
      delivered: 'bg-green-100 text-green-700',
      shipped:   'bg-blue-100  text-blue-700',
      pending:   'bg-yellow-100 text-yellow-700',
      cancelled: 'bg-red-100   text-red-500',
    };
    return styles[status] || 'bg-gray-100 text-gray-600';
  }

  fmt(v: string | number): string {
    const n = +v;
    return `${n % 1 === 0 ? n : n.toFixed(2)} DH`;
  }
}