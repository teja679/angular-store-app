import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/interfaces/product';
import { ProductService } from '../../../core/services/product';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { LoaderComponent } from '../../../shared/components/loader';
import { ErrorComponent } from '../../../shared/components/error';
import { TruncatePipe } from '../../../shared/pipes/truncate-pipe';
import { SearchComponent } from '../../../shared/components/search/search';
import { PaginationComponent } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, LoaderComponent, ErrorComponent, TruncatePipe, SearchComponent, PaginationComponent],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductList implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  paginatedProducts: Product[] = [];
  isLoading = true;
  error: string | null = null;
  searchTerm: string = '';
  
  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 1;
  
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
      next: (products) => {
        this.products = products;
        this.applyFiltersAndPagination();
      },
      error: () => this.error = 'Failed to load products, Please try again later.'
    })
  }

  onSearchChange(searchTerm: string): void {
    this.searchTerm = searchTerm;
    this.currentPage = 1; // Reset to first page when searching
    this.applyFiltersAndPagination();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.applyFiltersAndPagination();
  }

  private applyFiltersAndPagination(): void {
    // Apply search filter
    this.filteredProducts = this.products.filter(product =>
      product.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    );

    // Calculate pagination
    this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    
    // Apply pagination
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedProducts = this.filteredProducts.slice(startIndex, endIndex);
  }

  onProductClick(productId: number): void {
    this.router.navigate(['/products', productId])
  }
}
