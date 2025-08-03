import { Component } from '@angular/core';
import { ProductList } from '../../components/product-list/product-list';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [ProductList],
  templateUrl: './products-page.html',
  styleUrl: './products-page.scss'
})
export class ProductsPage {

}
