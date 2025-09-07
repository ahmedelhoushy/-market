import { Routes } from '@angular/router';
import { AllProductsComponent } from './products/components/all-products/all-products.component';
import { ProductDetailesComponent } from './products/components/product-detailes/product-detailes.component';
import { CartComponent } from './carts/components/cart/cart.component';

export const routes: Routes = [
  {path:"", redirectTo:"products", pathMatch:"full"},
  {path:"products" , component:AllProductsComponent},
  {path:"details/:id" , component:ProductDetailesComponent},
  {path:"cart" , component:CartComponent},
  {path:"**", redirectTo:"products" , pathMatch:"full"}


];
