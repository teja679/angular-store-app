import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../core/services/product';
import { Product } from '../../../core/interfaces/product';
import { LoaderComponent } from '../../../shared/components/loader';
import { ErrorComponent } from '../../../shared/components/error';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [CommonModule, FormsModule, LoaderComponent, ErrorComponent],
  templateUrl: './products-page.html',
  styleUrls: ['./products-page.scss']
})
export class ProductsPage implements OnInit {
  products = signal<Product[]>([]);
  filteredProducts = signal<Product[]>([]);
  loading = signal(false);
  error = signal(false);
  searchTerm = signal('');
  currentPage = signal(1);
  itemsPerPage = signal(8);
  category = signal<string | null>(null);

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['name']) {
        this.category.set(params['name']);
        this.loadProductsByCategory(params['name']);
      } else {
        this.category.set(null);
        this.loadAllProducts();
      }
    });
  }

  loadAllProducts(): void {
    this.loading.set(true);
    this.error.set(false);
    
    this.productService.getAllProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.filteredProducts.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }
    });
  }

  loadProductsByCategory(category: string): void {
    this.loading.set(true);
    this.error.set(false);
    
    this.productService.getProductsByCategory(category).subscribe({
      next: (products) => {
        this.products.set(products);
        this.filteredProducts.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }
    });
  }

  onSearchChange(searchTerm: string): void {
    this.searchTerm.set(searchTerm);
    this.currentPage.set(1);
    
    if (!searchTerm.trim()) {
      this.filteredProducts.set(this.products());
    } else {
      const filtered = this.products().filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      this.filteredProducts.set(filtered);
    }
  }

  onProductClick(productId: number): void {
    this.router.navigate(['/products', productId]);
  }

  get paginatedProducts(): Product[] {
    const startIndex = (this.currentPage() - 1) * this.itemsPerPage();
    const endIndex = startIndex + this.itemsPerPage();
    return this.filteredProducts().slice(startIndex, endIndex);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredProducts().length / this.itemsPerPage());
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  changePage(page: number): void {
    this.currentPage.set(page);
  }

  goToCategories(): void {
    this.router.navigate(['/categories']);
  }
}
