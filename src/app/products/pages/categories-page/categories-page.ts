import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../../core/services/product';
import { Router } from '@angular/router';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-categories-page',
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
    this.router.navigate(['/categories', category]);
  }
}