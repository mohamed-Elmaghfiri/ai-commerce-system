// admin-categories.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AsideComponent } from '../../components/aside/aside.component';
<<<<<<< HEAD
// adjust path if needed
=======
 // adjust path if needed
>>>>>>> 506711a76825527ec735adf08f6412712ee9476a

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [AsideComponent, CommonModule, FormsModule],
  templateUrl: './admin-categories.component.html',
  styleUrl: './admin-categories.component.css',
})
export class AdminCategoriesComponent implements OnInit {
  api = 'http://127.0.0.1:8000/api';

  activeTab = 'categories';

  categories: any[] = [];

  category: any = {
    name: '',
    slug: '',
  };

  selectedFile: File | null = null;

  onFileSelect(event: any) {
    const files = event.target.files;
    if (files && files.length > 0) {
      this.selectedFile = files[0];
    }
  }

  constructor(private http: HttpClient) {}

  // ── Lifecycle ─────────────────────────────────────────────
  ngOnInit(): void {
    this.loadCategories();
  }

  // ── Tabs ──────────────────────────────────────────────────
  setTab(tab: string): void {
    this.activeTab = tab;
  }

  // ── Load Categories ───────────────────────────────────────
  loadCategories(): void {
    this.http.get<any[]>(`${this.api}/categories/`).subscribe({
      next: (data) => {
        this.categories = data;
        console.log('Categories:', this.categories);
      },
      error: (err) => console.error('Load categories error:', err),
    });
  }

  // ── Save Category ─────────────────────────────────────────
  // ── Save Category ─────────────────────────────────────────
<<<<<<< HEAD
  onSaveCategory(): void {
    if (!this.category.name || !this.category.slug) {
      console.error('Please fill in all required fields');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.category.name.trim());
    formData.append('slug', this.category.slug.trim());

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http.post(`${this.api}/categories/`, formData, { headers }).subscribe({
      next: (res: any) => {
        console.log('Category saved:', res);
        this.resetForm();
        this.loadCategories();
      },
      error: (err: any) => console.error('Save error:', err.error),
    });
=======
onSaveCategory(): void {
  if (!this.category.name || !this.category.slug) {
    console.error('Please fill in all required fields');
    return;
  }

  const formData = new FormData();
  formData.append('name', this.category.name.trim());
  formData.append('slug', this.category.slug.trim());

  if (this.selectedFile) {
    formData.append('image', this.selectedFile);
  }

  const token = sessionStorage.getItem('token');
  const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

  this.http.post(`${this.api}/categories/`, formData, { headers }).subscribe({
    next: (res: any) => {
      console.log('Category saved:', res);
      this.resetForm();
      this.loadCategories();
    },
    error: (err: any) => console.error('Save error:', err.error),
  });
}

  // ── Edit Category ─────────────────────────────────────────
  editCategory(cat: any): void {
    this.category = { ...cat };
    this.selectedFile = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
>>>>>>> 506711a76825527ec735adf08f6412712ee9476a
  }

  // ── Delete Category ───────────────────────────────────────
  deleteCategory(slug: string): void {
    if (!confirm('Delete this category?')) return;

    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http.delete(`${this.api}/categories/${slug}/`, { headers }).subscribe({
      next: (res: any) => {
        console.log('Category deleted:', res);
        this.loadCategories();
      },
      error: (err: any) => console.error('Delete error:', err.error),
    });
  }

  // ── Reset Form ────────────────────────────────────────────
  resetForm(): void {
    this.category = { name: '', slug: '' };
    this.selectedFile = null;
  }
<<<<<<< HEAD

  // State properties (add to your class)
  isEditCategoryModalOpen = false;
  editingCategory: any = null;
  editingCategoryFile: File | null = null;

  editCategory(category: any) {
    this.http.get(`${this.api}/categories/${category.slug}/`).subscribe({
      next: (data) => {
        this.editingCategory = data;
        this.isEditCategoryModalOpen = true;
      },
      error: (err) => console.error(err),
    });
  }

  closeEditCategoryModal() {
    this.isEditCategoryModalOpen = false;
    this.editingCategory = null;
    this.editingCategoryFile = null;
  }

  onEditCategoryFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.editingCategoryFile = input.files[0];
    }
  }

  onUpdateCategory() {
    if (!this.editingCategory.name || !this.editingCategory.slug) {
      console.error('Please fill in all required fields');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.editingCategory.name.trim());
    formData.append('slug', this.editingCategory.slug.trim());

    if (this.editingCategoryFile) {
      formData.append('image', this.editingCategoryFile);
    }

    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http
      .patch(`${this.api}/categories/${this.editingCategory.slug}/`, formData, {
        headers,
      })
      .subscribe({
        next: (res: any) => {
          console.log('Category updated', res);
          this.editingCategoryFile = null;
          this.loadCategories(); // replace with whatever your fetch method is named
          this.closeEditCategoryModal();
        },
        error: (err: any) => console.error('Update error:', err.error),
      });
  }
}
=======
}
>>>>>>> 506711a76825527ec735adf08f6412712ee9476a
