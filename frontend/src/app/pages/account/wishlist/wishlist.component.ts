import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './wishlist.component.html',
})
export class MYWishlistComponent {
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
      price: 160,
      image: 'assets/images/cooler.png',
    },
    {
      id: 3,
      name: 'GP11 Gamepad',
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

  recommendedItems = [
    {
      id: 5,
      name: 'ASUS FHD Gaming Monitor',
      price: 960,
      oldPrice: 1160,
      discount: '-35%',
      rating: 5,
      reviews: 65,
      image: 'assets/images/monitor.png',
    },
    {
      id: 6,
      name: 'IPS LCD Gaming Monitor',
      price: 1160,
      rating: 4,
      reviews: 99,
      image: 'assets/images/monitor2.png',
    },
  ];

  removeItem(id: number) {
    this.wishlistItems = this.wishlistItems.filter((item) => item.id !== id);
  }

  moveAllToBag() {
    console.log('Moving all items to cart...');
  }
}
