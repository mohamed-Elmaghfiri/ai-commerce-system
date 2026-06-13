import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserMenuComponent } from '../user-menu/user-menu.component';
import { WishlistService } from '../../services/wishlist.service';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../services/search.service';
import { ProductService } from '../../services/product.service';
import { ImageSearchService } from '../../services/image-search.service';
import { CartService } from '../../services/cart.service';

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
  // ========================
  // STATE
  // ========================
  wishlistCount = 0;
  cartCount = 0;

  filteredProducts: any[] = [];
  allProducts: any[] = [];
  searchText = '';

  cartCount : any;

  isImageSearchLoading = false;
  imageSearchError = '';

  // ✅ FIX: missing variable for animation
  showSecond = false;
  showFreeShippingModal = false;
  showFreeShippingModalv2 = false;

  private intervalId: any;

  constructor(
    public router: Router,
    private wishlistService: WishlistService,
    private searchService: SearchService,
    private productService: ProductService,
    private imageSearchService: ImageSearchService,
<<<<<<< HEAD
    private cartService: CartService
=======
    private cartService: CartService,
>>>>>>> fix_ui
  ) {}

  // ========================
  // SEARCH (TEXT)
  // ========================
  onSearch() {
    this.searchService.updateSearch(this.searchText);

    if (this.searchText.trim() === '') {
      this.filteredProducts = [];
      return;
    }

    this.productService.searchProducts(this.searchText).subscribe({
      next: (res) => {
        this.filteredProducts = res;
      },
      error: (err) => {
        console.error('SEARCH ERROR:', err);
        this.filteredProducts = [];
      },
    });
  }

  // ========================
  // NAVIGATION
  // ========================
  goToProduct(slug: string) {
    this.filteredProducts = [];
    this.searchText = '';
    this.router.navigate(['/product', slug]);
  }

  // ========================
  // IMAGE SEARCH
  // ========================
  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    this.isImageSearchLoading = true;
    this.imageSearchError = '';
    this.filteredProducts = [];

    this.imageSearchService.searchByImage(file, 5).subscribe({
      next: (res) => {
        this.filteredProducts = res.results || [];
        this.isImageSearchLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.imageSearchError = 'Image search failed';
        this.isImageSearchLoading = false;
      },
    });

    input.value = '';
  }

  // ========================
  // INIT
  // ========================
  ngOnInit() {
    this.wishlistService.wishlistCount.subscribe((count) => {
      this.wishlistCount = count;
    });

    this.cartService.cartCount.subscribe((count) => {
      this.cartCount = count;
    });

    this.productService.getProducts().subscribe((res: any[]) => {
      this.allProducts = res;
    });

    this.wishlistService.loadWishlist();
    this.cartService.loadCart();

    this.getCartCount();

    // ✅ FIXED ANIMATION LOOP
    this.intervalId = setInterval(() => {
      this.showSecond = !this.showSecond;
    }, 5000);
  }

  getCartCount() {
    this.cartService.getCartCount().subscribe((data) => {
      this.cartCount = data;
      console.log('Cart count updated:', this.cartCount);
    });
  }

  // ========================
  // CLEANUP (IMPORTANT)
  // ========================
  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  // ========================
  // AUTH HELPERS
  // ========================
  hideAuthUI(): boolean {
    return this.router.url === '/signup' || this.router.url === '/login';
  }

  isLoggedIn(): boolean {
    return !!sessionStorage.getItem('token');
  }
}
