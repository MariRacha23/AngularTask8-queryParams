import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Product } from '../../core/services/product';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit{
private route = inject(ActivatedRoute);
  private productService = inject(Product);

  public product = signal<any>(null);
  public errorMessage = false;

  ngOnInit(): void {
    this.route.queryParams
      .pipe(
        switchMap((params) => {
          const id = params['id'];
          return this.productService.getProductById(id);
        })
      )
      .subscribe({
        next: (res) => {
          this.product.set(res);
          this.errorMessage = false;
        },
        error: (err) => {
          console.error('Fetch Error:', err);
          this.errorMessage = true;
        },
      });
  }
}