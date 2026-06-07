import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  private apiUrl = 'http://127.0.0.1:8000/api/reviews/';

  constructor(private http: HttpClient) {}

  private getAuthHeaders() {
    const token = sessionStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`,
      }),
    };
  }
  getMyReviews() {
    return this.http.get<any[]>('http://127.0.0.1:8000/api/my-reviews/', {
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem('token')}`,
      },
    });
  }
  getReviews() {
    return this.http.get<any[]>(this.apiUrl, this.getAuthHeaders());
  }

  updateReview(id: number, data: any) {
    return this.http.put(`${this.apiUrl}${id}/`, data, this.getAuthHeaders());
  }

  deleteReview(id: number) {
    return this.http.delete(`${this.apiUrl}${id}/`, this.getAuthHeaders());
  }
}
