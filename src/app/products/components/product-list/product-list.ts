import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/interfaces/product';
import { ProductService } from '../../../core/services/product';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { LoaderComponent } from '../../../shared/components/loader';
import { ErrorComponent } from '../../../shared/components/error';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, LoaderComponent, ErrorComponent],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductList implements OnInit {
  products: Product[] = [];
  isLoading = true;
  error: string | null = null;
  constructor(
    private productService: ProductService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.error = null;

    this.productService.getAllProducts().pipe(
      finalize(() => this.isLoading = false)
    ).subscribe({
      next: (products) => this.products = products,
      error: () => this.error = 'Failed to load products, Please try again later.'
    })
  }

  onProductClick(productId: number): void {
    this.router.navigate(['/products', productId])
  }
}
