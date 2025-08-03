import { Routes } from '@angular/router';
import { ProductsPage } from './products/pages/products-page/products-page';
import { ProductDetail } from './products/components/product-detail/product-detail';
import { CategoriesPage } from './products/pages/categories-page/categories-page';
import { CategoryProducts } from './products/pages/category-products/category-products';

export const routes: Routes = [
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  { path: 'products', component: ProductsPage },
  { path: 'products/:id', component: ProductDetail },
  { path: 'categories', component: CategoriesPage },
  { path: 'categories/:name', component: CategoryProducts },
  { path: '**', redirectTo: '/products' }
];
