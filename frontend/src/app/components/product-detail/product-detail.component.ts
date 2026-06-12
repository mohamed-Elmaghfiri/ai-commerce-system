import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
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

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const slug = params['slug']; // Capture the string slug
      this.loadProduct(slug);
    });
  }

  loadProduct(slug: string) {
    this.productService.getProductBySlug(slug).subscribe({
      next: (data) => {
        this.product = data;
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
}
