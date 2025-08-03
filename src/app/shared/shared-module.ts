import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from './components/loader';
import { ErrorComponent } from './components/error';
import { TruncatePipe } from './pipes/truncate-pipe';

@NgModule({
  imports: [
    CommonModule,
    LoaderComponent,
    ErrorComponent,
    TruncatePipe
  ],
  exports: [
    LoaderComponent,
    ErrorComponent,
    TruncatePipe
  ]
  // No declarations array needed for standalone components
})
export class SharedModule { }