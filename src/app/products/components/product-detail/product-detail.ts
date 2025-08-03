import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../core/services/product';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Product } from '../../../core/interfaces/product';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';
import { LoaderComponent } from '../../../shared/components/loader';
import { ErrorComponent } from '../../../shared/components/error';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule,  // Added for routerLink if needed
    LoaderComponent, 
    ErrorComponent
  ],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.scss']
})
export class ProductDetail implements OnInit {
  product: Product | null = null;
  isLoading = true;
  error: string | null = null;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProductFromRoute();
  }

  private loadProductFromRoute(): void {
    const productId = this.route.snapshot.paramMap.get('id');
    
    if (!productId || isNaN(+productId)) {
      this.router.navigate(['/products'], { replaceUrl: true });
      return;
    }

    this.loadProduct(+productId);
  }

  private loadProduct(id: number): void {
    this.isLoading = true;
    this.error = null;
    
    this.productService.getProductById(id).pipe(
      catchError((err) => {
        console.error('Product load error:', err);
        this.error = 'Failed to load product details. Please try again later.';
        return of(null);
      }),
      finalize(() => this.isLoading = false)
    ).subscribe({
      next: (product) => {
        this.product = product;
        if (!product) {
          this.error = 'Product not found.';
        }
      },
      error: () => {
        this.error = 'An unexpected error occurred.';
      }
    });
  }

  goBack(): void {
    // Using router navigation with state management
    this.router.navigate(['/products'], {
      state: { preserveFilters: true } // Example of state preservation
    });
  }
}