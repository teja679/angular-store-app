import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../core/services/product';
import { Product } from '../../../core/interfaces/product';
import { finalize } from 'rxjs';
import { LoaderComponent } from '../../../shared/components/loader';
import { ErrorComponent } from '../../../shared/components/error';
import { TruncatePipe } from '../../../shared/pipes/truncate-pipe';

@Component({
  selector: 'app-category-products',
  standalone: true,
  imports: [CommonModule, LoaderComponent, ErrorComponent, TruncatePipe],
  templateUrl: './category-products.html',
  styleUrls: ['./category-products.scss']
})
export class CategoryProducts implements OnInit {
  products: Product[] = [];
  categoryName: string = '';
  isLoading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const category = this.route.snapshot.paramMap.get('name');
    if (category) {
      this.categoryName = category;
      this.loadProductsByCategory(category);
    } else {
      this.router.navigate(['/categories']);
    }
  }

  loadProductsByCategory(category: string): void {
    this.isLoading = true;
    this.error = null;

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

  goBackToCategories(): void {
    this.router.navigate(['/categories']);
  }
}