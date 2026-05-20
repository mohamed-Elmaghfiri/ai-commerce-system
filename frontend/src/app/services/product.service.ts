import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = 'http://127.0.0.1:8000/api/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  // Change from id: number to slug: string
  getProductBySlug(slug: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${slug}/`);
    // Ensure your Django URL ends with a slash if using DefaultRouter
  }

  getProductsByCategory(slug: string) {
    return this.http.get<any[]>(`${this.apiUrl}?category=${slug}`);
  }
}
