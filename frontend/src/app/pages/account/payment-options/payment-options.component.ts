import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment-options',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payment-options.component.html',
})
export class PaymentOptionsComponent {
  paymentMethods = [
    {
      id: 1,
      type: 'Visa',
      detail: 'Ending in 4455',
      expiry: '12/26',
      isDefault: true,
      icon: 'bi-credit-card-2-front',
    },
    {
      id: 2,
      type: 'PayPal',
      detail: 'rimel1111@gmail.com',
      expiry: null, // No expiry for PayPal
      isDefault: false,
      icon: 'bi-paypal', // Bootstrap icon for PayPal
    },
    {
      id: 3,
      type: 'Mastercard',
      detail: 'Ending in 8899',
      expiry: '05/25',
      isDefault: false,
      icon: 'bi-credit-card',
    },
  ];

  deletePayment(id: number) {
    this.paymentMethods = this.paymentMethods.filter((p) => p.id !== id);
  }
}
