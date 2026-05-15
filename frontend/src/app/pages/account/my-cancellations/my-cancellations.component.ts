import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-cancellations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-cancellations.component.html',
})
export class MyCancellationsComponent {
  cancellations = [
    {
      orderId: '99854',
      item: 'LCD Gaming Monitor',
      cancelDate: 'May 12, 2026',
      amount: 370.0,
      reason: 'Changed my mind',
      image: 'assets/images/monitor.png',
    },
    {
      orderId: '99210',
      item: 'Wired Keyboard AK-900',
      cancelDate: 'April 05, 2026',
      amount: 960.0,
      reason: 'Found a better price',
      image: 'assets/images/keyboard.png',
    },
  ];
}
