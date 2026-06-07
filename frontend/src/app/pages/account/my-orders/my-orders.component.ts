import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrderService } from '../../../services/order.service';
// import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-orders.component.html',
})
export class MyOrdersComponent implements OnInit {
  orders: any[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.orderService.getOrders().subscribe({
      next: (res) => {
        this.orders = res;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  getStatusClass(status: string) {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'text-green-600 bg-green-50';

      case 'shipped':
        return 'text-blue-600 bg-blue-50';

      case 'pending':
        return 'text-amber-600 bg-amber-50';

      case 'cancelled':
        return 'text-red-600 bg-red-50';

      default:
        return 'text-gray-600 bg-gray-50';
    }
  }
}
