import { Component, Input, OnInit } from '@angular/core';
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

  reviews: Review[] = [];
  totalReviews = 0;
  averageRating: number | null = null;

  // form
  newRating: number | null = null;
  newDescription = '';
  hoveredStar = 0;
  submitError = '';
  submitSuccess = '';
  isLoggedIn = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.isLoggedIn = !!sessionStorage.getItem('token');
    this.currentUsername = sessionStorage.getItem('username') || '';
    this.loadReviews();
  }

  loadReviews(): void {
    this.http
      .get<
        Review[]
      >(`http://127.0.0.1:8000/api/reviews/?product=${this.productId}`)
      .subscribe({
        next: (data) => {
          this.reviews = data;
          this.totalReviews = data.length;
          this.calculateAverage();
        },
        error: () => {},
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

  setRating(star: number): void {
    this.newRating = this.newRating === star ? null : star;
  }

  getStars(rating: number | null): string[] {
    if (!rating) return Array(5).fill('empty');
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

  // modals
  isEditModalOpen = false;

  // edit form
  editingReviewId: number | null = null;
  editRating: number | null = null;
  editDescription = '';
  editHoveredStar = 0;

  // user
  currentUsername = '';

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

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    const body: any = {
      description: this.editDescription,
      product: this.productId,
    };

    if (this.editRating !== null) {
      body.rating = this.editRating;
    } else {
      body.rating = null;
    }

    this.http
      .patch(
        `http://127.0.0.1:8000/api/reviews/${this.editingReviewId}/`,
        body,
        { headers },
      )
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
    const confirmDelete = confirm(
      'Are you sure you want to delete this review?',
    );

    if (!confirmDelete) return;

    const token = sessionStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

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
