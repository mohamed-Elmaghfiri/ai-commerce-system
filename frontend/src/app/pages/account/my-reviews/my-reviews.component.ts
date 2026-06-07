import { Component, OnInit } from '@angular/core';
import { ReviewService } from '../../../services/review.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
// import { ReviewService } from 'src/app/services/review.service';

@Component({
  selector: 'app-my-reviews',
  imports: [CommonModule, FormsModule],
  templateUrl: './my-reviews.component.html',
  styleUrls: ['./my-reviews.component.css'],
})
export class MyReviewsComponent implements OnInit {
  reviews: any[] = [];
  editingReviewId: number | null = null;

  editForm = {
    rating: 0,
    description: '',
  };

  constructor(private reviewService: ReviewService) {}

  ngOnInit(): void {
    this.loadReviews();
  }

  loadReviews(): void {
    this.reviewService.getMyReviews().subscribe({
      next: (data) => {
        this.reviews = data ?? [];
      },
      error: (err) => {
        console.error(err);
        this.reviews = [];
      },
    });
  }

  startEdit(review: any): void {
    this.editingReviewId = review.id;
    this.editForm = {
      rating: review.rating,
      description: review.description,
    };
  }

  cancelEdit(): void {
    this.editingReviewId = null;
    this.editForm = { rating: 0, description: '' };
  }
  saveEdit(reviewId: number): void {
    this.reviewService.updateReview(reviewId, this.editForm).subscribe({
      next: () => {
        this.cancelEdit();
        this.loadReviews();
      },
      error: (err) => console.error(err),
    });
  }

  deleteReview(id: number): void {
    this.reviewService.deleteReview(id).subscribe({
      next: () => {
        this.reviews = this.reviews.filter((r) => r.id !== id);
      },
      error: (err) => console.error(err),
    });
  }
}
