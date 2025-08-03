import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/products', 
    pathMatch: 'full' 
  },
  { 
    path: 'products', 
    loadComponent: () => import('./products/pages/products-page/products-page').then(m => m.ProductsPage) 
  },
  { 
    path: 'products/:id', 
    loadComponent: () => import('./products/components/product-detail/product-detail').then(m => m.ProductDetail) 
  },
  { 
    path: 'categories', 
    loadComponent: () => import('./products/pages/categories-page/categories-page').then(m => m.CategoriesPage) 
  },
  { 
    path: 'categories/:name', 
    loadComponent: () => import('./products/pages/products-page/products-page').then(m => m.ProductsPage) 
  }
];
