// shared/components/error/error.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-error',
  imports: [CommonModule],
  template: `
    <div class="alert alert-danger" role="alert">
      {{ message }}
    </div>
  `,
  styles: []
})
export class ErrorComponent {
  @Input() message: string = 'An error occurred.';
}