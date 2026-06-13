import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ReviewsComponent } from '../reviews/reviews.component';
import { RelatedItemsComponent } from '../related-items/related-items.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RelatedItemsComponent,ReviewsComponent],
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent implements OnInit {
  product: any;
  quantity: number = 2;
  selectedSize: string = 'M';
  private baseUrl = 'http://127.0.0.1:8000';

  // Dynamic review statistics
  totalReviewsCount = 0;
  averageProductRating: number | null = null;

  // Share popover state
  showSharePopover = false;
  copySuccess = false;
  productSlug = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private productService: ProductService,
    private cartService: CartService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const slug = params['slug']; // Capture the string slug
      this.productSlug = slug;
      this.loadProduct(slug);
    });
  }

  loadProduct(slug: string) {
    this.productService.getProductBySlug(slug).subscribe({
      next: (data) => {
        this.product = data;
        // Use rating from product API immediately so stars are visible on first render
        if (data.average_rating != null) {
          this.averageProductRating = Math.round(data.average_rating * 10) / 10;
        }
        window.scrollTo(0, 0);
      },
      error: (err) => console.error('Product not found by slug', err),
    });
  }

  selectedImage: string | null = null;
  isClicked: boolean = false;
  selectImage(image: string) {
    this.selectedImage = image;
    this.isClicked = !this.isClicked;
  }

  getImageUrl(path: string | null): string {
    return path ? `${this.baseUrl}${path}` : 'assets/images/placeholder.png';
  }

  updateQty(val: number) {
    if (this.quantity + val >= 1) this.quantity += val;
  }

  onReviewsLoaded(stats: { total: number; average: number | null }): void {
    this.totalReviewsCount = stats.total;
    this.averageProductRating = stats.average;
  }

  getStars(rating: number | null): string[] {
    if (rating === null || rating === undefined) return Array(5).fill('empty');
    return Array.from({ length: 5 }, (_, i) =>
      i < Math.floor(rating) ? 'full' : i < rating ? 'half' : 'empty',
    );
  }

  scrollToReviews(): void {
    const el = document.getElementById('reviews-anchor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  toggleSharePopover(): void {
    this.showSharePopover = !this.showSharePopover;
  }

  getProductItemId(): string {
    if (!this.product) return '78M9K51W72';
    // Generate a semi-random unique item code
    const numPart = (this.product.id * 187 + 341).toString(36).toUpperCase();
    return `78M9K${numPart}`;
  }

  copyItemId(): void {
    navigator.clipboard.writeText(this.getProductItemId());
    this.copySuccess = true;
    setTimeout(() => {
      this.copySuccess = false;
    }, 2000);
  }

  getProductShareUrl(): string {
    const slug = this.product?.slug || this.productSlug || 'iPhone14';
    return `http://localhost:4200/product/${slug}`;
  }

  getShareUrlFor(platform: string): string {
    const shareUrl = this.getProductShareUrl();
    const encodedUrl = encodeURIComponent(shareUrl);
    const text = encodeURIComponent(`Check out this product: ${this.product?.name}`);

    switch (platform) {
      case 'twitter':
        return `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${text}`;
      case 'facebook':
        return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
      case 'pinterest':
        return `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${text}`;
      case 'email':
        return `mailto:?subject=${text}&body=Check%20it%20out%20here:%20${encodedUrl}`;
      default:
        return '#';
    }
  }

  copyLink(): void {
    navigator.clipboard.writeText(this.getProductShareUrl());
    this.copySuccess = true;
    setTimeout(() => {
      this.copySuccess = false;
    }, 2000);
  }

  buyNow(): void {
    const token = sessionStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    const payload = { product_id: this.product.id, quantity: this.quantity };

    this.http.post('http://127.0.0.1:8000/api/cart/', payload, { headers }).subscribe({
      next: () => {
        this.cartService.loadCart();
        this.router.navigate(['/cart']);
      },
      error: (err) => {
        console.error('Error adding to cart:', err);
        this.router.navigate(['/cart']);
      }
    });
  }
}
