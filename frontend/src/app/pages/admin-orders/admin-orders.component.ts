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

  // delete modal
  showDeleteModal = false;
  orderToDelete: Order | null = null;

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

  notification: { message: string; type: 'success' | 'error' } | null = null;

  showNotification(message: string, type: 'success' | 'error' = 'success'): void {
    this.notification = { message, type };
    setTimeout(() => {
      this.notification = null;
    }, 4000);
  }

  onStatusChange(order: Order, event: any): void {
    const newStatus = event.target.value;
    this.http
      .patch(
        `${this.API}/orders/${order.id}/update/`,
        { status: newStatus },
        { headers: this.headers }
      )
      .subscribe({
        next: (updated: any) => {
          const index = this.orders.findIndex(o => o.id === updated.id);
          if (index !== -1) this.orders[index] = updated;
          this.calculateCounts();
          this.applyFilter();
          this.showNotification('Order status updated successfully!', 'success');
        },
        error: (err) => {
          console.error(err);
          const errMsg = err.error?.error || err.error?.detail || 'Could not update order status.';
          this.showNotification(errMsg, 'error');
          this.applyFilter();
        },
      });
  }

  triggerDeleteConfirm(order: Order): void {
    this.orderToDelete = order;
    this.showDeleteModal = true;
  }

  cancelDelete(): void {
    this.orderToDelete = null;
    this.showDeleteModal = false;
  }

  confirmDeleteOrder(): void {
    if (!this.orderToDelete) return;
    const orderId = this.orderToDelete.id;
    this.http
      .delete(`${this.API}/orders/${orderId}/`, { headers: this.headers })
      .subscribe({
        next: () => {
          this.orders = this.orders.filter(o => o.id !== orderId);
          this.calculateCounts();
          this.applyFilter();
          this.showNotification('Order deleted successfully!', 'success');
          this.cancelDelete();
        },
        error: (err) => {
          console.error(err);
          const errMsg = err.error?.error || err.error?.detail || 'Could not delete order.';
          this.showNotification(errMsg, 'error');
          this.cancelDelete();
        },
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