import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="search-container mb-4">
      <div class="input-group">
        <input 
          type="text" 
          class="form-control" 
          placeholder="Search products..." 
          [(ngModel)]="searchTerm"
          (input)="onSearch()"
        >
        <button 
          class="btn btn-outline-secondary" 
          type="button"
          (click)="clearSearch()"
          *ngIf="searchTerm"
        >
          Clear
        </button>
      </div>
    </div>
  `,
  styles: [`
    .search-container {
      max-width: 400px;
    }
  `]
})
export class SearchComponent {
  searchTerm: string = '';
  @Output() searchChange = new EventEmitter<string>();

  onSearch(): void {
    this.searchChange.emit(this.searchTerm);
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.searchChange.emit('');
  }
}