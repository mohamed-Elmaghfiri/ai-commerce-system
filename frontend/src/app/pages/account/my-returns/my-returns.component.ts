import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-returns',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-returns.component.html',
})
export class MyReturnsComponent {
  returns = [
    {
      orderId: '654789',
      item: 'Havic HV G-92 Gamepad',
      date: 'May 10, 2026',
      amount: 192.0,
      status: 'Processing',
      image: 'assets/images/gamepad.png',
    },
    {
      orderId: '654123',
      item: 'AK-900 Wired Keyboard',
      date: 'April 28, 2026',
      amount: 960.0,
      status: 'Completed',
      image: 'assets/images/keyboard.png',
    },
  ];

  getStatusClass(status: string) {
    switch (status) {
      case 'Processing':
        return 'text-orange-500 bg-orange-50';
      case 'Completed':
        return 'text-green-500 bg-green-50';
      default:
        return 'text-gray-500 bg-gray-50';
    }
  }
}
