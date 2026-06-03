import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:8000/api/auth/user/';

  constructor(private http: HttpClient) {}

  private getAuthHeaders() {
    const token = sessionStorage.getItem('token');

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  }

  getProfile(): Observable<any> {
    return this.http.get(this.apiUrl, this.getAuthHeaders());
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put(this.apiUrl, data, this.getAuthHeaders());
  }
}
