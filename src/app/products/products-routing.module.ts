import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductsPage } from './pages/products-page/products-page';
import { ProductDetail } from './components/product-detail/product-detail';
import { CategoriesPage } from './pages/categories-page/categories-page';

const routes: Routes = [
  { 
    path: '', 
    component: ProductsPage 
  },
  { 
    path: ':id', 
    component: ProductDetail 
  },
  { 
    path: 'categories', 
    component: CategoriesPage 
  },
  { 
    path: 'categories/:name', 
    component: ProductsPage 
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductsRoutingModule { }