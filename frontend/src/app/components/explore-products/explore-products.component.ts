import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { RouterLink } from '@angular/router';
import { LoadingComponent } from '../../shared/loading/loading.component';
import { HttpClient, HttpHeaders } from '@angular/common/http';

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
    private http: HttpClient,
  ) {}

  token = sessionStorage.getItem('token');
  headers = new HttpHeaders({
    Authorization: `Bearer ${this.token}`,
  });

  // toggleWishlist(productId: number) {
  //   const token = sessionStorage.getItem('token');
  //   const headers = new HttpHeaders({
  //     Authorization: `Bearer ${token}`,
  //   });
  //   console.log(this.products.find((p) => p.id === productId));
  //   this.http
  //     .post(
  //       'http://127.0.0.1:8000/api/wishlist/',
  //       {
  //         product: productId,
  //         user: sessionStorage.getItem('userId'),
  //       },
  //       { headers: headers },
  //     )
  //     .subscribe({
  //       next: (res: any) => {
  //         console.log('Wishlist updated:', res);
  //         this.wishlistService.loadWishlist();
  //       },
  //       error: (err: any) => {
  //         console.log('Wishlist update error:', err.error);
  //       },
  //     });
  // }
  toggleWishlist(productId: number) {
    console.log('PRODUCT ID SENT:', productId);
    const items = this.wishlistService.wishlistItems;

    const index = items.findIndex((x) => x.product.id === productId);

    if (index !== -1) {
      const itemId = items[index].id;

      items.splice(index, 1);
      this.wishlistService.wishlistCount.next(items.length);

      this.wishlistService.removeFromWishlist(itemId).subscribe();
    } else {
      this.wishlistService.addToWishlist(productId).subscribe(() => {
        this.wishlistService.loadWishlist();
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
