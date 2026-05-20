import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserMenuComponent } from '../user-menu/user-menu.component';
import { WishlistService } from '../../services/wishlist.service';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../services/search.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLinkActive,
    RouterLink,
    CommonModule,
    UserMenuComponent,
    FormsModule,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  wishlistCount = 0;

  constructor(
    public router: Router,
    private wishlistService: WishlistService,
    private searchService: SearchService,
    private productService: ProductService,
  ) {}
  searchText = '';
  onSearch() {
    this.searchService.updateSearch(this.searchText);

    if (this.searchText.trim() === '') {
      this.filteredProducts = [];
      return;
    }

    this.filteredProducts = this.allProducts.filter((product) =>
      product.name.toLowerCase().includes(this.searchText.toLowerCase()),
    );
  }
  goToProduct(slug: string) {
    this.filteredProducts = [];
    this.searchText = '';

    this.router.navigate(['/product', slug]);
  }
  ngOnInit() {
    this.wishlistService.wishlistCount.subscribe((count) => {
      this.wishlistCount = count;
    });
    this.productService.getProducts().subscribe((res: any[]) => {
      this.allProducts = res;
    });

    this.wishlistService.loadWishlist();
  }

  hideAuthUI(): boolean {
    return this.router.url === '/signup' || this.router.url === '/login';
  }

  isLoggedIn(): boolean {
    return !!sessionStorage.getItem('token');
  }

  filteredProducts: any[] = [];
  allProducts: any[] = [];
}
