import { Component, OnInit } from '@angular/core';
import { Products } from '../../service/products';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../shared/shared-module';
import { ProductComponent } from "../product/product.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-all-products',
  imports: [CommonModule, SharedModule, ProductComponent , RouterModule],
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.css'
})
export class AllProductsComponent implements OnInit {
products:any[]=[];
// categories:any[]=[];
loading:boolean=false;
cartProduct:any[]=[];


  constructor (private service:Products) { }


ngOnInit(): void {
  this.getProducts();
  // this.getCategories();

}

getProducts() {
  this.loading=true;
  this.service.getAllProducts().subscribe((res:any) => {
   this.products= res
   this.loading=false;
 }  , error => {
  alert(error + 'Failed to get products')
  this.loading=false;
 })
}
//  filterCategories(event:any){
// getCategories() {
//   this.service.getCategory().subscribe((res:any) => {
//     // console.log(res);

//    this.categories= res;
//  }  , error => {
//   alert(error + 'Failed to get categories')
//  })
// }

// filterCategories(event:any){

// let value = event.target.value;


//  if(value == " All"){
//     this.getProducts();
//   }
//   else{
//     this.getProductsCategories(value);
//   }

// }
// getProductsCategories(keyWord:string){
// this.service.getProductByCategory(keyWord).subscribe((res:any) =>{
// this.products = res
// })
// }

addToCart(event:any){
  if("cart" in localStorage){
    this.cartProduct = JSON.parse(localStorage.getItem("cart")!);
    let exist = this.cartProduct.find(item => item.item.id == event.item.id);
    if(exist){
      alert("This product is already in your cart!");
    }else{
      this.cartProduct.push(event);
      localStorage.setItem("cart", JSON.stringify(this.cartProduct));
    }
  }else{
    this.cartProduct.push(event);
    localStorage.setItem("cart", JSON.stringify(this.cartProduct));
  }
}
}
