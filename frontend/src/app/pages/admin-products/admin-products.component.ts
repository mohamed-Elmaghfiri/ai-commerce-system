import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AsideComponent } from '../../components/aside/aside.component';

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

  constructor(private http: HttpClient) {}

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
<<<<<<< HEAD
  editingProductFile: File | null = null;
=======
>>>>>>> 506711a76825527ec735adf08f6412712ee9476a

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

<<<<<<< HEAD
  onEditProductFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.editingProductFile = input.files[0];
    }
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

    if (this.editingProductFile) {
      formData.append('image', this.editingProductFile);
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

=======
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
  formData.append('is_active', this.editingProduct.is_active ? 'true' : 'false');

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

>>>>>>> 506711a76825527ec735adf08f6412712ee9476a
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
<<<<<<< HEAD

  isAddImagesModalOpen = false;
  addImagesProduct: any = null;
  selectedProductImage: File | null = null;
  productImagePreview: string | null = null;
  productImages: any[] = [];
  loadingProductImages = false;

  addImages(product: any) {
    this.addImagesProduct = product;
    this.isAddImagesModalOpen = true;
    this.selectedProductImage = null;
    this.productImagePreview = null;
    this.loadProductImages(product.slug);
  }

  closeAddImagesModal() {
    this.isAddImagesModalOpen = false;
    this.addImagesProduct = null;
    this.selectedProductImage = null;
    this.productImagePreview = null;
    this.productImages = [];
  }

  loadProductImages(slug: string) {
    this.loadingProductImages = true;
    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http
      .get<any[]>(`${this.api}/products/${slug}/images/`, { headers })
      .subscribe({
        next: (res) => {
          this.productImages = res;
          this.loadingProductImages = false;
        },
        error: (err) => {
          console.error(err);
          this.loadingProductImages = false;
        },
      });
  }

  onProductImageSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    this.selectedProductImage = input.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      this.productImagePreview = e.target?.result as string;
    };
    reader.readAsDataURL(this.selectedProductImage);
  }

  onUploadProductImage() {
    if (!this.selectedProductImage) return;

    const formData = new FormData();
    formData.append('product', this.addImagesProduct.id);
    formData.append('image', this.selectedProductImage);

    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http
      .post(
        `${this.api}/products/${this.addImagesProduct.slug}/images/`,
        formData,
        { headers },
      )
      .subscribe({
        next: () => {
          this.selectedProductImage = null;
          this.productImagePreview = null;
          this.loadProductImages(this.addImagesProduct.slug);
        },
        error: (err: any) => console.error('Upload error:', err.error),
      });
  }

  deleteProductImage(imageId: number) {
    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http
      .delete(
        `${this.api}/products/${this.addImagesProduct.slug}/images/${imageId}/`,
        { headers },
      )
      .subscribe({
        next: () => this.loadProductImages(this.addImagesProduct.slug),
        error: (err: any) => console.error('Delete error:', err.error),
      });
  }
=======
>>>>>>> 506711a76825527ec735adf08f6412712ee9476a
}
