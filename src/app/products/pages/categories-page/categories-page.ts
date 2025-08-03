import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../core/services/product';
import { Router } from '@angular/router';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';
import { LoaderComponent } from '../../../shared/components/loader';
import { ErrorComponent } from '../../../shared/components/error';

@Component({
  selector: 'app-categories-page',
  standalone: true,
  imports: [CommonModule, LoaderComponent, ErrorComponent],
  templateUrl: './categories-page.html',
  styleUrls: ['./categories-page.scss']
})
export class CategoriesPage implements OnInit {
  categories: string[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.isLoading = true;
    this.error = null;
    
    this.productService.getAllCategories().pipe(
      finalize(() => this.isLoading = false)
    ).subscribe({
      next: (categories) => this.categories = categories,
      error: () => this.error = 'Failed to load categories. Please try again later.'
    });
  }

  onCategoryClick(category: string): void {
    this.router.navigate(['/products/categories', category]);
  }
}