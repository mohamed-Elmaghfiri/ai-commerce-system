import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wishlist',
  imports: [CommonModule],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent {
  wishlistItems = [
    {
      id: 1,
      name: 'Gucci duffle bag',
      price: 960,
      oldPrice: 1160,
      discount: '-35%',
      image: 'assets/images/bag.png',
    },
    {
      id: 2,
      name: 'RGB liquid CPU Cooler',
      price: 1960,
      image: 'assets/images/cooler.png',
    },
    {
      id: 3,
      name: 'GP11 Shooter USB Gamepad',
      price: 550,
      image: 'assets/images/gamepad.png',
    },
    {
      id: 4,
      name: 'Quilted Satin Jacket',
      price: 750,
      image: 'assets/images/jacket.png',
    },
  ];
}
