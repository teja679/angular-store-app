import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../core/services/product';
import { Product } from '../../../core/interfaces/product';
import { finalize } from 'rxjs';
import { LoaderComponent } from '../../../shared/components/loader';
import { ErrorComponent } from '../../../shared/components/error';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [CommonModule, LoaderComponent, ErrorComponent],
  templateUrl: './products-page.html',
  styleUrl: './products-page.scss'
})
export class ProductsPage implements OnInit {
  products: Product[] = [];
  isLoading = true;
  error: string | null = null;
  currentCategory: string | null = null;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const category = params['name'];
      if (category) {
        this.loadProductsByCategory(category);
      } else {
        this.loadAllProducts();
      }
    });
  }

  loadAllProducts(): void {
    this.isLoading = true;
    this.error = null;
    this.currentCategory = null;

    this.productService.getAllProducts().pipe(
      finalize(() => this.isLoading = false)
    ).subscribe({
      next: (products) => this.products = products,
      error: () => this.error = 'Failed to load products. Please try again later.'
    });
  }

  loadProductsByCategory(category: string): void {
    this.isLoading = true;
    this.error = null;
    this.currentCategory = category;

    this.productService.getProductsByCategory(category).pipe(
      finalize(() => this.isLoading = false)
    ).subscribe({
      next: (products) => this.products = products,
      error: () => this.error = 'Failed to load products for this category. Please try again later.'
    });
  }

  onProductClick(productId: number): void {
    this.router.navigate(['/products', productId]);
  }
}
