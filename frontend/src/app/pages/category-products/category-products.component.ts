import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { CategoryBrowseComponent } from '../../components/category-browse/category-browse.component';

@Component({
  selector: 'app-category-products',
  standalone: true,
  imports: [CommonModule, RouterLink, CategoryBrowseComponent],
  templateUrl: './category-products.component.html',
})
export class CategoryProductsComponent implements OnInit {
  products: any[] = [];
  categorySlug!: string;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.categorySlug = params.get('slug')!;
      this.loadProducts();
    });
  }

  loadProducts() {
    this.productService
      .getProductsByCategory(this.categorySlug)
      .subscribe((res) => {
        this.products = res;
      });
  }
}
