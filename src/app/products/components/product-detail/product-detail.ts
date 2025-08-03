import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../core/services/product';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../../core/interfaces/product';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { LoaderComponent } from '../../../shared/components/loader';
import { ErrorComponent } from '../../../shared/components/error';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, LoaderComponent, ErrorComponent],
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
    const productId = this.route.snapshot.paramMap.get('id');
    
    if (productId) {
      this.loadProduct(+productId);
    } else {
      this.router.navigate(['/products']);
    }
  }

  loadProduct(id: number): void {
    this.isLoading = true;
    this.error = null;
    
    this.productService.getProductById(id).pipe(
      catchError(() => {
        this.error = 'Failed to load product details.';
        return of(null);
      })
    ).subscribe(product => {
      this.product = product;
      this.isLoading = false;
      
      if (!product) {
        this.error = 'Product not found.';
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}