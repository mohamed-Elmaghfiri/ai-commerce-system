import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent implements OnInit {
  wishlistItems: any[] = [];

  constructor(private wishlistService: WishlistService) {}

  ngOnInit() {
    this.wishlistService.loadWishlist();

    setTimeout(() => {
      this.wishlistItems = this.wishlistService.wishlistItems;
      console.log('Wishlist Items s:', this.wishlistItems);
    }, 300);
  }

  remove(id: number) {
    this.wishlistService.removeFromWishlist(id).subscribe({
      next: () => {
        // remove from UI instantly
        this.wishlistItems = this.wishlistItems.filter(
          (item) => item.wishlistId !== id,
        );

        // update navbar counter
        this.wishlistService.wishlistCount.next(this.wishlistItems.length);

        console.log('Removed successfully');
      },
      error: (err) => {
        console.log('Remove error:', err);
      },
    });
  }
}
