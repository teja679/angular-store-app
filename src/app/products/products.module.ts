import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from '../shared/components/loader';
import { ErrorComponent } from '../shared/components/error';

@Component({
  selector: 'app-product-detail',
  standalone: true,  // Make this component standalone
  imports: [
    CommonModule,    // Required for *ngIf and currency pipe
    LoaderComponent, // Import standalone LoaderComponent
    ErrorComponent   // Import standalone ErrorComponent
  ],
  templateUrl: './components/product-detail/product-detail.html',
  styleUrls: ['./components/product-detail/product-detail.scss']
})
export class ProductDetailComponent {
  // Your component logic here
}