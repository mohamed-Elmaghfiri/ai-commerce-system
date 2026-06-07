import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { WishlistService } from '../../services/wishlist.service';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-best-selling',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './best-selling.component.html',
})
export class BestSellingComponent implements OnInit {
  products: any[] = [];
  showAll: boolean = false;
  private baseUrl = 'http://127.0.0.1:8000';

  constructor(
    private productService: ProductService,
    public wishlistService: WishlistService,
  ) {}
  toggleWishlist(productId: number) {
    this.wishlistService.toggleWishlist(productId);
  }
  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => (this.products = data),
      error: (err) => console.error('Error loading products', err),
    });
  }

  toggleView() {
    this.showAll = !this.showAll;
  }

  getImageUrl(path: string | null): string {
    return path ? `${this.baseUrl}${path}` : 'assets/images/placeholder.png';
  }
}
