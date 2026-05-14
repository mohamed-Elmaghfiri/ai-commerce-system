import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../services/category.service';

interface Category {
  id: number;
  name: string;
  image?: string | null;
}

@Component({
  selector: 'app-category-browse',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-browse.component.html',
})
export class CategoryBrowseComponent implements OnInit {
  categories: Category[] = [];

  selectedCategory: number | null = null;

  loading = true;

  private baseUrl = 'http://127.0.0.1:8000';

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.fetchCategories();
  }

  fetchCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (data: Category[]) => {
        this.categories = data;

        if (this.categories.length > 0) {
          this.selectedCategory = this.categories[0].id;
        }

        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load categories:', err);
        this.loading = false;
      },
    });
  }

  getImageUrl(imagePath: string | null | undefined): string | null {
    if (!imagePath) return null;

    return imagePath.startsWith('http')
      ? imagePath
      : `${this.baseUrl}${imagePath}`;
  }

  // selectCategory(id: number): void {
  //   this.selectedCategory = id;
  // }
  selectCategory(id: number) {
    this.selectedCategory = this.selectedCategory === id ? null : id;
  }
  getIcon(name: string): string {
    const iconMap: Record<string, string> = {
      Electronics: 'bi-cpu',
      Clothing: 'bi-handbag',
      Shoes: 'bi-person-walking',
      Books: 'bi-book',
      'Home & Kitchen': 'bi-house',
      Phones: 'bi-smartphone',
      SmartWatch: 'bi-watch',
      Camera: 'bi-camera',
      Gaming: 'bi-controller',
    };

    return iconMap[name] || 'bi-tag';
  }

  isSelected(id: number): boolean {
    return this.selectedCategory === id;
  }
  currentTranslate = 0;

  slideWidth = 202; // card width + gap

  nextSlide(): void {
    const maxTranslate = (this.categories.length - 6) * this.slideWidth;

    if (this.currentTranslate < maxTranslate) {
      this.currentTranslate += this.slideWidth;
    }
  }

  prevSlide(): void {
    if (this.currentTranslate > 0) {
      this.currentTranslate -= this.slideWidth;
    }
  }
}
