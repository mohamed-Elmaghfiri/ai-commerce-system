import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-explore-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './explore-products.component.html',
})
export class ExploreProductsComponent implements OnInit {
  products: any[] = [];
  private baseUrl = 'http://127.0.0.1:8000';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => (this.products = data),
      error: (err) => console.error('Failed to load explore products', err),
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
