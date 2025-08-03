// shared/components/loader/loader.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-loader',
  imports: [CommonModule], // Required for ngIf, ngFor etc.
  template: `
    <div class="spinner-border text-primary" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
    <p class="mt-2">Loading...</p>
  `,
  styles: [`
    :host {
      display: block;
      text-align: center;
    }
  `]
})
export class LoaderComponent {}