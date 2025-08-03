import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { ProductsRoutingModule } from './products-routing.module';
import { LoaderComponent } from '../shared/components/loader';
import { ErrorComponent } from '../shared/components/error';

@NgModule({
    declarations: [],
    imports: [
        CommonModule,
        HttpClientModule,
        FormsModule,
        RouterModule,
        ProductsRoutingModule,
        LoaderComponent,
        ErrorComponent
    ]
})
export class ProductsModule { }