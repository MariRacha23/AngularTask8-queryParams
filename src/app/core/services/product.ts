import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Product {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.everrest.educata.dev/shop/products';

  getProducts(page: number = 1, pageSize: number = 10): Observable<any> {
    const params = new HttpParams()
      .set('page_index', page.toString())
      .set('page_size', pageSize.toString());

    return this.http.get(`${this.apiUrl}/all`, { params });
  }

  getProductById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/id/${id}`);
  }
}
