import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { RouterLink } from '@angular/router';
import { LoadingComponent } from '../../shared/loading/loading.component';

import { WishlistService } from '../../services/wishlist.service';
@Component({
  selector: 'app-explore-products',
  standalone: true,
  imports: [CommonModule, RouterLink, LoadingComponent],
  templateUrl: './explore-products.component.html',
})
export class ExploreProductsComponent implements OnInit {
  loading = true;
  error = false;
  products: any[] = [];
  private baseUrl = 'http://127.0.0.1:8000';

  constructor(
    private productService: ProductService,
    public wishlistService: WishlistService,
  ) {}

  toggleWishlist(productId: number) {
    if (this.wishlistService.isInWishlist(productId)) {
      this.wishlistService.removeFromWishlist(productId).subscribe(() => {
        this.wishlistService.wishlistItems =
          this.wishlistService.wishlistItems.filter((id) => id !== productId);

        this.wishlistService.wishlistCount.next(
          this.wishlistService.wishlistItems.length,
        );
      });
    } else {
      this.wishlistService.addToWishlist(productId).subscribe(() => {
        this.wishlistService.wishlistItems.push(productId);

        this.wishlistService.wishlistCount.next(
          this.wishlistService.wishlistItems.length,
        );
      });
    }
  }
  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.error = true;
      },
    });
  }

  getImageUrl(path: string | null): string {
    return path ? `${this.baseUrl}${path}` : 'assets/images/placeholder.png';
  }

  // inside your class
  isExpanded: boolean = false;

  toggleProducts(): void {
    this.isExpanded = !this.isExpanded;
  }

  currentIndex = 0;
  visibleCount = 8; // 2 rows × 4 columns

  get visibleProducts() {
    return this.products.slice(
      this.currentIndex,
      this.currentIndex + this.visibleCount,
    );
  }

  next() {
    if (this.currentIndex + this.visibleCount < this.products.length) {
      this.currentIndex += this.visibleCount;
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex -= this.visibleCount;
    }
  }
}
