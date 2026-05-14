import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-related-items',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './related-items.component.html',
})
export class RelatedItemsComponent implements OnInit, OnChanges {
  @Input() categoryName: string = '';
  @Input() currentProductSlug: string = ''; // Added to avoid showing the current product in the list
  relatedProducts: any[] = [];
  private baseUrl = 'http://127.0.0.1:8000';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.fetchRelated();
  }

  ngOnChanges(): void {
    this.fetchRelated();
  }

  fetchRelated(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        // Filter by category AND exclude the product currently being viewed
        this.relatedProducts = data.filter(
          (p) =>
            p.category_name === this.categoryName &&
            p.slug !== this.currentProductSlug,
        );
      },
      error: (err) => console.error('Error fetching related products', err),
    });
  }

  getImageUrl(path: string | null): string {
    return path ? `${this.baseUrl}${path}` : 'assets/images/placeholder.png';
  }
}
