import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Product } from '../../core/services/product';

@Component({
  selector: 'app-products-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList implements OnInit {
  private productService = inject(Product);

  public products = signal<any[]>([]);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts(1, 12).subscribe({
      next: (res) => {
        const list = res.products ? res.products : res;
        this.products.set(list);
      },
      error: (err) => console.error('Error loading products:', err),
    });
  }
}
