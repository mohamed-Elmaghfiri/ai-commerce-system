import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-account-dashboard',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './account-dashboard.component.html',
  styleUrl: './account-dashboard.component.css',
})
export class AccountDashboardComponent {
  user: any = {};

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile() {
    this.userService.getProfile().subscribe({
      next: (data) => {
        this.user = data;
      },
      error: (err) => {
        console.error('Failed to load profile', err);
      },
    });
  }

  saveProfile() {
    this.userService.updateProfile(this.user).subscribe({
      next: (res) => {
        console.log('Profile updated', res);
      },
      error: (err) => {
        console.error('Update failed', err);
      },
    });
  }
}
