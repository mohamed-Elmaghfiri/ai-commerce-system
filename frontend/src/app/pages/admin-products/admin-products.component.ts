import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AsideComponent } from '../../components/aside/aside.component';
import { ProductService } from '../../services/product.service';
import { WishlistCountService } from '../../services/wishlist-count.service';

@Component({
  selector: 'app-admin-products',
  imports: [AsideComponent, CommonModule, FormsModule],
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.css',
})
export class AdminProductsComponent {
  api = 'http://127.0.0.1:8000/api';

  activeTab = 'products';

  categories: any[] = [];
  products: any[] = [];
  productAnalytic: any;

  product: any = {
    name: '',
    slug: '',
    price: null,
    discount_price: null,
    stock: null,
    category: '',
    description: '',
    is_active: false,
  };

  selectedFile: File | null = null;

  onFileSelect(event: any) {
    const files = event.target.files;
    if (files && files.length > 0) {
      this.selectedFile = files[0];
    }
  }

  constructor(
    private http: HttpClient,
    private productService: ProductService,
    private wishlistCountService: WishlistCountService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  // Tabs
  setTab(tab: string) {
    this.activeTab = tab;
  }

  // Load Categories
  loadCategories() {
    this.http.get<any[]>(`${this.api}/categories/`).subscribe({
      next: (data) => {
        this.categories = data;
        console.log(this.categories);
      },
      error: (err) => console.error(err),
    });
  }

  // Load Products
  loadProducts() {
    this.http.get<any[]>(`${this.api}/products/`).subscribe({
      next: (data) => (this.products = data),
      error: (err) => console.error(err),
    });
  }

  // Save Product
  onSaveProduct() {
    // Validate required fields
    if (
      !this.product.name ||
      !this.product.slug ||
      !this.product.price ||
      !this.product.stock ||
      !this.product.category
    ) {
      console.error('Please fill in all required fields');
      return;
    }

    const formData = new FormData();

    formData.append('name', this.product.name.trim());
    formData.append('slug', this.product.slug.trim());
    formData.append('price', parseFloat(this.product.price).toString());
    formData.append(
      'discount_price',
      this.product.discount_price
        ? parseFloat(this.product.discount_price).toString()
        : '',
    );
    formData.append('stock', parseInt(this.product.stock).toString());
    formData.append('category', this.product.category.toString());
    formData.append('description', this.product.description.trim());
    formData.append('is_active', this.product.is_active);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    this.http.post(`${this.api}/products/`, formData, { headers }).subscribe({
      next: (res: any) => {
        console.log('Product saved', res);
        this.resetForm();
        this.loadProducts();
      },
      error: (err: any) => {
        console.error('Error details:', err.error);
      },
    });
  }

  isEditModalOpen = false;
  editingProduct: any = null;

  editProduct(product: any) {
    this.http.get(`${this.api}/products/${product.slug}/`).subscribe({
      next: (data) => {
        this.editingProduct = data;
        this.isEditModalOpen = true;
        console.log(data);
      },
      error: (err) => console.error(err),
    });
  }

  closeEditModal() {
    this.isEditModalOpen = false;
    this.editingProduct = null;
  }

  isShowingAnalyticsModal = false;
  productSlug: string | null = null;

  showAnalyticsModal(product: any) {
    this.productAnalytic = null;
    this.count = { wishlist_count: null, order_count: null };
    this.productSlug = product.slug;
    this.isShowingAnalyticsModal = true;
    this.loadProduct(product.slug);
    this.getWishlistCount(product.id);
  }

  closeAnalyticsModal() {
    this.isShowingAnalyticsModal = false;
    this.productSlug = null;
    this.productAnalytic = null;
  }

  loadProduct(slug: any) {
    this.productService.getProductBySlug(slug).subscribe({
      next: (data) => {
        this.productAnalytic = data;
        window.scrollTo(0, 0);
      },
      error: (err) => console.error('Product not found by slug', err),
    });
  }

  count: { wishlist_count: number | null; order_count: number | null } = {
    wishlist_count: null,
    order_count: null
  };

  readonly circumference = 2 * Math.PI * 60; // r = 60

  get sentimentItems() {
    if (!this.productAnalytic || !this.productAnalytic.sentiment_summary) {
      return [];
    }
    const s = this.productAnalytic.sentiment_summary;
    return [
      { label: 'Positive', value: s.positive_pct, color: '#22c55e' },
      { label: 'Neutral',  value: s.neutral_pct,  color: '#eab308' },
      { label: 'Negative', value: s.negative_pct, color: '#ef4444' },
    ];
  }

  getCircumference(pct: number): number {
    return (pct / 100) * this.circumference;
  }

  getArcLength(pct: number): number {
    return (pct / 100) * this.circumference;
  }

  getWishlistCount(productId: number) {
    this.wishlistCountService.getWishlistCount(productId).subscribe({
      next: (data) => {
        this.count.wishlist_count = data.wishlist_count;
        this.count.order_count = data.order_count;
        console.log('Wishlist count:', this.count.wishlist_count);
      },
      error: (err) => console.error('Error fetching wishlist count', err),
    });
  }

  onUpdateProduct() {
    if (
      !this.editingProduct.name ||
      !this.editingProduct.slug ||
      !this.editingProduct.price ||
      !this.editingProduct.stock ||
      !this.editingProduct.category
    ) {
      console.error('Please fill in all required fields');
      return;
    }

    const formData = new FormData();

    formData.append('name', this.editingProduct.name.trim());
    formData.append('slug', this.editingProduct.slug.trim());
    formData.append('price', parseFloat(this.editingProduct.price).toString());
    formData.append(
      'discount_price',
      this.editingProduct.discount_price
        ? parseFloat(this.editingProduct.discount_price).toString()
        : '',
    );
    formData.append('stock', parseInt(this.editingProduct.stock).toString());
    formData.append('category', this.editingProduct.category.toString());
    formData.append('description', this.editingProduct.description.trim());
    formData.append(
      'is_active',
      this.editingProduct.is_active ? 'true' : 'false',
    );

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    this.http
      .patch(`${this.api}/products/${this.editingProduct.slug}/`, formData, {
        headers,
      })
      .subscribe({
        next: (res: any) => {
          console.log('Product updated', res);
          this.selectedFile = null;
          this.loadProducts();
          this.closeEditModal();
        },
        error: (err: any) => {
          console.error('Update error:', err.error);
        },
      });
  }

  deleteProduct(slug: number) {
    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    this.http.delete(`${this.api}/products/${slug}/`, { headers }).subscribe({
      next: (res: any) => {
        console.log('Product deleted', res);
        this.loadProducts();
      },
      error: (err: any) => {
        console.error('Error details:', err.error);
      },
    });
  }

  resetForm() {
    this.product = {
      name: '',
      slug: '',

      price: null,
      discount_price: null,
      stock: null,
      category: '',
      description: '',
    };
    this.selectedFile = null;
  }
}
