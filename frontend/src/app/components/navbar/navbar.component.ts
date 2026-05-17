import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserMenuComponent } from '../user-menu/user-menu.component';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLinkActive, RouterLink, CommonModule, UserMenuComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  wishlistCount = 0;

  constructor(
    public router: Router,
    private wishlistService: WishlistService,
  ) {}

  ngOnInit() {
    this.wishlistService.wishlistCount.subscribe((count) => {
      this.wishlistCount = count;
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
