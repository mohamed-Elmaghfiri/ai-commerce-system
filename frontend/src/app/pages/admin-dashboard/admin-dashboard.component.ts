import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { AsideComponent } from '../../components/aside/aside.component';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, AsideComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})
export class AdminDashboardComponent implements OnInit {
  dashboard: any;

  token = sessionStorage.getItem('token');
  headers = new HttpHeaders({ Authorization: `Bearer ${this.token}` });

  monthLabels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  months = [
    { height: 0 }, { height: 0 }, { height: 0 }, { height: 0 },
    { height: 0 }, { height: 0 }, { height: 0 }, { height: 0 },
    { height: 0 }, { height: 0 }, { height: 0 }, { height: 0 },
  ];

  topProducts = [
    { name: 'HAVIT Gamepad',    sold: 320 },
    { name: 'AK-900 Keyboard',  sold: 215 },
    { name: 'IPS Monitor 27"',  sold: 180 },
    { name: 'Wireless Earbuds', sold: 140 },
    { name: 'RGB Mouse',        sold: 98  },
  ];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http
      .get('http://127.0.0.1:8000/api/dashboard/', { headers: this.headers })
      .subscribe((res) => {
        this.dashboard = res;
      });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'delivered':   return 'bg-green-100 text-green-700';
      case 'pending':     return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':   return 'bg-red-100 text-red-700';
      case 'shipped':
      case 'processing':  return 'bg-blue-100 text-blue-700';
      default:            return 'bg-gray-100 text-gray-700';
    }
  }
}