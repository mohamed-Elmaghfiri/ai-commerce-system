// import { Injectable } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';
// import { HttpClient } from '@angular/common/http';

// @Injectable({
//   providedIn: 'root',
// })
// export class SearchService {
//   private searchText = new BehaviorSubject<string>('');

//   currentSearch = this.searchText.asObservable();

//   constructor(private http: HttpClient) {}

//   updateSearch(text: string) {
//     this.searchText.next(text);
//   }

//   searchProducts(query: string) {
//     return this.http.get('http://127.0.0.1:8000/api/search/?q=' + query);
//   }
// }

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SearchService {
  private searchText = new BehaviorSubject<string>('');

  currentSearch = this.searchText.asObservable();

  updateSearch(text: string) {
    this.searchText.next(text);
  }
}
