import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../services/category.service';
import { Router, ActivatedRoute } from '@angular/router';

interface Category {
  id: number;
  slug: string;
  name: string;
  image?: string | null;
}

@Component({
  selector: 'app-category-browse',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-browse.component.html',
  styleUrl: './category-browse.component.css',
})
export class CategoryBrowseComponent implements OnInit {
  categories: Category[] = [];

  selectedCategory: string | null = null;

  loading = true;
  error = false;

  private baseUrl = 'http://127.0.0.1:8000';

  constructor(
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.fetchCategories();
  }

  fetchCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (data: Category[]) => {
        this.categories = data;

        const urlSlug = this.route.snapshot.paramMap.get('slug');

        if (urlSlug) {
          this.selectedCategory = urlSlug;
        } else if (this.categories.length > 0) {
          this.selectedCategory = this.categories[0].slug;
        }

        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load categories:', err);
        this.loading = false;
        this.error = true;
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
  selectCategory(slug: string) {
    this.selectedCategory = slug; // ✅ makes it red immediately
    this.router.navigate(['/category', slug]);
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

  isSelected(slug: string): boolean {
    return this.selectedCategory === slug;
  }
  currentTranslate = 0;

  slideWidth = 140; // pill width + gap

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
