import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { CategoryBrowseComponent } from '../../components/category-browse/category-browse.component';
import { BestSellingComponent } from '../../components/best-selling/best-selling.component';
import { MusicBannerComponent } from '../../components/music-banner/music-banner.component';
import { ExploreProductsComponent } from '../../components/explore-products/explore-products.component';
import { FeaturesComponent } from '../../components/features/features.component';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    HeroComponent,
    CategoryBrowseComponent,
    BestSellingComponent,
    MusicBannerComponent,
    ExploreProductsComponent,
    FeaturesComponent,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {}
