import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { UserMenuComponent } from '../user-menu/user-menu.component';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-navbar',
  imports: [RouterLinkActive, RouterLink, CommonModule, UserMenuComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  constructor(public router: Router) {}

  hideAuthUI(): boolean {
    return this.router.url === '/signup' || this.router.url === '/login';
  }
  isLoggedIn(): boolean {
    return !!sessionStorage.getItem('token');
  }
}
