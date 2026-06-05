// import { Component, OnInit } from '@angular/core';
// import { Router, RouterLink, RouterLinkActive } from '@angular/router';
// import { CommonModule } from '@angular/common';
// import { UserMenuComponent } from '../user-menu/user-menu.component';
// import { WishlistService } from '../../services/wishlist.service';
// import { FormsModule } from '@angular/forms';
// import { SearchService } from '../../services/search.service';
// import { ProductService } from '../../services/product.service';
// import { ImageSearchService } from '../../services/image-search.service';

// @Component({
//   selector: 'app-navbar',
//   standalone: true,
//   imports: [
//     RouterLinkActive,
//     RouterLink,
//     CommonModule,
//     UserMenuComponent,
//     FormsModule,
//   ],
//   templateUrl: './navbar.component.html',
//   styleUrl: './navbar.component.css',
// })
// export class NavbarComponent implements OnInit {
//   wishlistCount = 0;
//   filteredProducts: any[] = [];
//   allProducts: any[] = [];
//   searchText = '';

//   isImageSearchLoading = false;
//   imageSearchError = '';

//   constructor(
//     public router: Router,
//     private wishlistService: WishlistService,
//     private searchService: SearchService,
//     private productService: ProductService,
//     private imageSearchService: ImageSearchService,
//   ) {}

//   // onSearch() {
//   //   this.searchService.updateSearch(this.searchText);

//   //   if (this.searchText.trim() === '') {
//   //     this.filteredProducts = [];
//   //     return;
//   //   }

//   //   this.filteredProducts = this.allProducts.filter((product) =>
//   //     product.name.toLowerCase().includes(this.searchText.toLowerCase()),
//   //   );
//   // }
//   onSearch() {
//     this.searchService.updateSearch(this.searchText);

//     if (this.searchText.trim() === '') {
//       this.filteredProducts = [];
//       return;
//     }

//     this.searchService.searchProducts(this.searchText).subscribe({
//       next: (res) => {
//         this.filteredProducts = res;
//       },
//       error: (err) => {
//         console.error(err);
//         this.filteredProducts = [];
//       },
//     });
//   }
//   goToProduct(slug: string) {
//     this.filteredProducts = [];
//     this.searchText = '';
//     this.router.navigate(['/product', slug]);
//   }

//   onImageSelected(event: Event) {
//     const input = event.target as HTMLInputElement;
//     if (!input.files || input.files.length === 0) return;

//     const file = input.files[0];
//     this.isImageSearchLoading = true;
//     this.imageSearchError = '';
//     this.filteredProducts = [];

//     this.imageSearchService.searchByImage(file, 5).subscribe({
//       next: (res) => {
//         console.log('IMAGE SEARCH RESPONSE:', res);
//         console.log('RESULTS:', res.results);

//         this.filteredProducts = res.results || [];
//         this.isImageSearchLoading = false;
//       },
//       error: (err) => {
//         console.error('IMAGE SEARCH ERROR:', err);
//         this.imageSearchError = 'Image search failed. Try again.';
//         this.isImageSearchLoading = false;
//       },
//     });

//     // Reset input so same file can be re-selected
//     input.value = '';
//   }

//   ngOnInit() {
//     this.wishlistService.wishlistCount.subscribe((count) => {
//       this.wishlistCount = count;
//     });
//     this.productService.getProducts().subscribe((res: any[]) => {
//       this.allProducts = res;
//     });
//     this.wishlistService.loadWishlist();
//   }

//   hideAuthUI(): boolean {
//     return this.router.url === '/signup' || this.router.url === '/login';
//   }

//   isLoggedIn(): boolean {
//     return !!sessionStorage.getItem('token');
//   }
// }

import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserMenuComponent } from '../user-menu/user-menu.component';
import { WishlistService } from '../../services/wishlist.service';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../services/search.service';
import { ProductService } from '../../services/product.service';
import { ImageSearchService } from '../../services/image-search.service';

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

  filteredProducts: any[] = [];
  allProducts: any[] = [];
  searchText = '';

  isImageSearchLoading = false;
  imageSearchError = '';

  constructor(
    public router: Router,
    private wishlistService: WishlistService,
    private searchService: SearchService,
    private productService: ProductService,
    private imageSearchService: ImageSearchService,
  ) {}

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

  //  GO TO PRODUCT
  goToProduct(slug: string) {
    this.filteredProducts = [];
    this.searchText = '';
    this.router.navigate(['/product', slug]);
  }

  //  IMAGE SEARCH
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

  //  INIT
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
}
