import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AsideComponent } from '../../components/aside/aside.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [AsideComponent, CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  private api = 'http://127.0.0.1:8000/api/dashboard/users/';

  users: any[] = [];
  filteredUsers: any[] = [];
  loading = true;
  error = '';
  searchQuery = '';

  constructor(private http: HttpClient) {}

  private get headers(): HttpHeaders {
    const token = sessionStorage.getItem('token') ?? '';
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.http.get<any[]>(this.api, { headers: this.headers }).subscribe({
      next: (data) => {
        this.users = data;
        this.applyFilter();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Could not load users list. Make sure you are an administrator.';
        this.loading = false;
      }
    });
  }

  applyFilter(): void {
    if (!this.searchQuery.trim()) {
      this.filteredUsers = this.users;
      return;
    }
    const q = this.searchQuery.toLowerCase().trim();
    this.filteredUsers = this.users.filter(u =>
      (u.username && u.username.toLowerCase().includes(q)) ||
      (u.email && u.email.toLowerCase().includes(q)) ||
      (u.first_name && u.first_name.toLowerCase().includes(q)) ||
      (u.last_name && u.last_name.toLowerCase().includes(q))
    );
  }

  toggleUserStatus(user: any): void {
    const originalStatus = user.is_active;
    const newStatus = !originalStatus;
    
    // Optimistic UI update
    user.is_active = newStatus;

    this.http.patch(`${this.api}${user.id}/`, { is_active: newStatus }, { headers: this.headers }).subscribe({
      next: (res: any) => {
        user.is_active = res.is_active;
      },
      error: (err) => {
        console.error(err);
        // revert status on error
        user.is_active = originalStatus;
        alert('Could not update user status.');
      }
    });
  }

  deleteUser(user: any): void {
    const currentUserId = sessionStorage.getItem('userId');
    if (user.id.toString() === currentUserId) {
      alert('You cannot delete yourself!');
      return;
    }

    if (!confirm(`Are you sure you want to delete user "${user.username}"?`)) {
      return;
    }

    this.http.delete(`${this.api}${user.id}/`, { headers: this.headers }).subscribe({
      next: () => {
        this.users = this.users.filter(u => u.id !== user.id);
        this.applyFilter();
      },
      error: (err) => {
        console.error(err);
        alert(err.error?.error || 'Could not delete user.');
      }
    });
  }
}
