import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { RecommendationService } from '../../services/recommandations/recommendation.service';

@Component({
  selector: 'app-related-items',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './related-items.component.html',
})
export class RelatedItemsComponent implements OnInit, OnChanges {
  recommendations: any[] = [];
  private baseUrl = 'http://127.0.0.1:8000';

  constructor(
    private productService: ProductService,
    private recommendationService: RecommendationService,
  ) {}

  ngOnInit(): void {
    this.fetchRelated();
  }

  ngOnChanges(): void {
    this.fetchRelated();
  }

  fetchRelated(): void {
    this.recommendationService.getRecommendations().subscribe({
      next: (data) => {
        this.recommendations = data;
        console.log(data);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  getImageUrl(path: string | null): string {
    return path ? `${this.baseUrl}${path}` : 'assets/images/placeholder.png';
  }
}
