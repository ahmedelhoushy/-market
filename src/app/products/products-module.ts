import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AllProductsComponent } from './components/all-products/all-products.component';
import { ProductDetailesComponent } from './components/product-detailes/product-detailes.component';
import { ProductComponent } from './components/product/product.component';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [


  ],
  imports: [

    CommonModule,
    AllProductsComponent,
    ProductDetailesComponent,
    ProductComponent,
    FormsModule

  ],
})
export class ProductsModule { }
