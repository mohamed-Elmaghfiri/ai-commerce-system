import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ImageSearchService {
  // private apiUrl = 'http://localhost:8000/api/products/search-by-image/';
  private apiUrl = 'http://localhost:8000/api/search-by-image/';

  constructor(private http: HttpClient) {}

  searchByImage(file: File, topK: number = 5): Observable<any> {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post<any>(`${this.apiUrl}?top_k=${topK}`, formData);
  }
}
