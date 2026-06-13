import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import Review from '../../interfaces/Review';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reviews.component.html',
})
export class ReviewsComponent implements OnInit {
  @Input() productId!: number;
  @Output() reviewsStats = new EventEmitter<{ total: number; average: number | null }>();

  reviews: Review[] = [];
  totalReviews = 0;
  averageRating: number | null = null;

  // modal & stats state
  isAllReviewsModalOpen = false;
  ratingDistribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  selectedSort = 'Recommended';
  selectedRatingFilter: number | null = null;
  isSortDropdownOpen = false;
  isRatingDropdownOpen = false;

  // helpful/share mocks
  helpfulClickedReviews: Record<number, boolean> = {};
  helpfulCounts: Record<number, number> = {};

  // form
  newRating: number | null = null;
  newDescription = '';
  hoveredStar = 0;
  submitError = '';
  submitSuccess = '';
  isLoggedIn = false;

  // modals
  isEditModalOpen = false;

  // edit form
  editingReviewId: number | null = null;
  editRating: number | null = null;
  editDescription = '';
  editHoveredStar = 0;

  // user
  currentUsername = '';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.isLoggedIn = !!sessionStorage.getItem('token');
    this.currentUsername = sessionStorage.getItem('username') || '';
    this.loadReviews();
  }

  loadReviews(): void {
    this.http
      .get<Review[]>(`http://127.0.0.1:8000/api/reviews/?product=${this.productId}`)
      .subscribe({
        next: (data) => {
          this.reviews = data && data.length > 0 ? data : [];
          this.totalReviews = this.reviews.length;
          this.calculateAverage();
          this.calculateDistribution();
          this.reviewsStats.emit({ total: this.totalReviews, average: this.averageRating });
        },
        error: () => {
          // On error, show empty state — no mock data
          this.reviews = [];
          this.totalReviews = 0;
          this.averageRating = null;
          this.ratingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
          this.reviewsStats.emit({ total: 0, average: null });
        },
      });
  }

  calculateAverage(): void {
    const rated = this.reviews.filter((r) => r.rating !== null);
    if (rated.length === 0) {
      this.averageRating = null;
      return;
    }
    const sum = rated.reduce((acc, r) => acc + (r.rating ?? 0), 0);
    this.averageRating = Math.round((sum / rated.length) * 10) / 10;
  }

  calculateDistribution(): void {
    const rated = this.reviews.filter((r) => r.rating !== null);
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    if (rated.length === 0) {
      this.ratingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
      return;
    }

    rated.forEach((r) => {
      const val = Math.round(r.rating ?? 0);
      if (val >= 1 && val <= 5) {
        counts[val]++;
      }
    });

    const total = rated.length;
    this.ratingDistribution = {
      5: Math.round((counts[5] / total) * 1000) / 10,
      4: Math.round((counts[4] / total) * 1000) / 10,
      3: Math.round((counts[3] / total) * 1000) / 10,
      2: Math.round((counts[2] / total) * 1000) / 10,
      1: Math.round((counts[1] / total) * 1000) / 10,
    };
  }

  setRating(star: number): void {
    this.newRating = this.newRating === star ? null : star;
  }

  getStars(rating: number | null): string[] {
    if (rating === null || rating === undefined) return Array(5).fill('empty');
    return Array.from({ length: 5 }, (_, i) =>
      i < Math.floor(rating) ? 'full' : i < rating ? 'half' : 'empty',
    );
  }

  submitReview(): void {
    this.submitError = '';
    this.submitSuccess = '';

    if (!this.newDescription.trim()) {
      this.submitError = 'Please write a review description.';
      return;
    }

    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    const body: any = {
      product: this.productId,
      description: this.newDescription,
    };
    if (this.newRating !== null) body.rating = this.newRating;

    this.http
      .post('http://127.0.0.1:8000/api/reviews/', body, { headers })
      .subscribe({
        next: () => {
          this.submitSuccess = 'Review submitted successfully!';
          this.newDescription = '';
          this.newRating = null;
          this.loadReviews();
        },
        error: (err) => {
          this.submitError =
            err.error?.non_field_errors?.[0] ||
            'Something went wrong. Please try again.';
        },
      });
  }

  // Country code resolution to match photos
  getCountryCode(username: string): string {
    const name = username.toLowerCase();
    if (name.includes('poullain') || name.includes('philippe')) return 'fr';
    if (name.includes('noor') || name.includes('khan')) return 'ae';
    if (name.includes('ev') || name.includes('as')) return 'lt';
    if (name.includes('lani') || name.includes('alen')) return 'ge';

    const codes = ['fr', 'lt', 'ge', 'ae', 'us', 'ma', 'gb', 'de', 'es'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const idx = Math.abs(hash) % codes.length;
    return codes[idx];
  }

  getCountryName(code: string): string {
    const names: Record<string, string> = {
      fr: 'France',
      lt: 'Lithuania',
      ge: 'Georgia',
      ae: 'United Arab Emirates',
      us: 'United States',
      ma: 'Morocco',
      gb: 'United Kingdom',
      de: 'Germany',
      es: 'Spain',
    };
    return names[code] || 'United States';
  }

  getMockPurchasedVariant(reviewId: number): string {
    const variants = [
      'Premium Black / 10.24in(26cm)*39.37in(100cm)',
      'Premium Navy / 10.24in(26cm)*39.37in(100cm)',
      'Standard Gray / Default Size',
      'Ultra Green / Large Capacity',
      'Premium Red / Standard Size',
    ];
    return variants[reviewId % variants.length];
  }

  getFlagUrl(code: string): string {
    return `https://flagcdn.com/20x15/${code.toLowerCase()}.png`;
  }

  // Sort and filter logic for reviews list in modal
  get filteredAndSortedReviews(): Review[] {
    let result = [...this.reviews];

    if (this.selectedRatingFilter !== null) {
      result = result.filter(
        (r) => r.rating !== null && Math.round(r.rating) === this.selectedRatingFilter
      );
    }

    if (this.selectedSort === 'Recommended') {
      result.sort((a, b) => {
        const ratingDiff = (b.rating ?? 0) - (a.rating ?? 0);
        if (ratingDiff !== 0) return ratingDiff;
        const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
        const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
        return dateB - dateA;
      });
    } else if (this.selectedSort === 'Recent') {
      result.sort((a, b) => {
        const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
        const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
        return dateB - dateA;
      });
    } else if (this.selectedSort === 'High Rating') {
      result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    } else if (this.selectedSort === 'Low Rating') {
      result.sort((a, b) => (a.rating ?? 0) - (b.rating ?? 0));
    }

    return result;
  }

  toggleSortDropdown(): void {
    this.isSortDropdownOpen = !this.isSortDropdownOpen;
    this.isRatingDropdownOpen = false;
  }

  toggleRatingDropdown(): void {
    this.isRatingDropdownOpen = !this.isRatingDropdownOpen;
    this.isSortDropdownOpen = false;
  }

  selectSort(sort: string): void {
    this.selectedSort = sort;
    this.isSortDropdownOpen = false;
  }

  selectRatingFilter(filter: number | null): void {
    this.selectedRatingFilter = filter;
    this.isRatingDropdownOpen = false;
  }

  getHelpfulCount(reviewId: number): number {
    if (this.helpfulCounts[reviewId] === undefined) {
      this.helpfulCounts[reviewId] = (reviewId * 7) % 24;
    }
    return this.helpfulCounts[reviewId];
  }

  toggleHelpful(reviewId: number): void {
    if (this.helpfulClickedReviews[reviewId]) {
      this.helpfulClickedReviews[reviewId] = false;
      this.helpfulCounts[reviewId]--;
    } else {
      this.helpfulClickedReviews[reviewId] = true;
      this.helpfulCounts[reviewId]++;
    }
  }

  openAllReviewsModal(): void {
    this.isAllReviewsModalOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeAllReviewsModal(): void {
    this.isAllReviewsModalOpen = false;
    document.body.style.overflow = '';
  }

  openEditModal(review: Review): void {
    this.editingReviewId = review.id;
    this.editRating = review.rating;
    this.editDescription = review.description;
    this.isEditModalOpen = true;
  }

  closeEditModal(): void {
    this.isEditModalOpen = false;
    this.editingReviewId = null;
    this.editRating = null;
    this.editDescription = '';
    this.editHoveredStar = 0;
  }

  setEditRating(star: number): void {
    this.editRating = this.editRating === star ? null : star;
  }

  updateReview(): void {
    this.submitError = '';
    this.submitSuccess = '';

    if (!this.editDescription.trim()) {
      this.submitError = 'Please write a review description.';
      return;
    }

    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    const body: any = {
      description: this.editDescription,
      product: this.productId,
      rating: this.editRating,
    };

    this.http
      .patch(`http://127.0.0.1:8000/api/reviews/${this.editingReviewId}/`, body, { headers })
      .subscribe({
        next: () => {
          this.submitSuccess = 'Review updated successfully!';
          this.closeEditModal();
          this.loadReviews();
        },
        error: (err) => {
          this.submitError =
            err.error?.non_field_errors?.[0] ||
            'Something went wrong. Please try again.';
        },
      });
  }

  deleteReview(reviewId: number): void {
    const confirmDelete = confirm('Are you sure you want to delete this review?');
    if (!confirmDelete) return;

    const token = sessionStorage.getItem('token');
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http
      .delete(`http://127.0.0.1:8000/api/reviews/${reviewId}/`, { headers })
      .subscribe({
        next: () => {
          this.loadReviews();
        },
        error: () => {
          this.submitError = 'Failed to delete review.';
        },
      });
  }
}

