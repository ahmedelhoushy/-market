import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cart } from '../../service/cart';

@Component({
  selector: 'app-cart',
  imports: [ CommonModule , FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit  {
constructor(private service:Cart) { }
  cartProduct: any[] = [];
  total: number = 0;
  success:boolean = false;
  ngOnInit(): void {
    this.getCartProducts();
  }

getCartProducts() {
  if("cart" in localStorage){
    this.cartProduct = JSON.parse(localStorage.getItem("cart")!);
  }
  // console.log(this.cartProduct);
this.getTotalPrice()
}
getTotalPrice() {
  this.total = 0
  for(let item in this.cartProduct){
    this.total += this.cartProduct[item].item.price * this.cartProduct[item].quantity;
  }
}

minsAmount(index:number){
 this.cartProduct[index].quantity --;
 this.getTotalPrice();
 localStorage.setItem("cart", JSON.stringify(this.cartProduct));

}
detectChange(){
  localStorage.setItem("cart", JSON.stringify(this.cartProduct));
}
addAmount(index:number){
 this.cartProduct[index].quantity ++;
 this.getTotalPrice();
  localStorage.setItem("cart", JSON.stringify(this.cartProduct));

}
deleteProduct(index:number){
  this.cartProduct.splice(index, 1);
  this.getTotalPrice();
  localStorage.setItem("cart", JSON.stringify(this.cartProduct));
}
clearData(){
  this.cartProduct = []
  this.getTotalPrice();
    localStorage.setItem("cart", JSON.stringify(this.cartProduct));
}
addCart(){
let products = this.cartProduct.map(item =>{

  return {
    "productId": item.item.id,
    "quantity": item.quantity
  }
})
  let model = {
"id": 4,
"userId": 6666565 ,
"products": products
  }

  this.service.createNewCart(model).subscribe(res => {
    this.success = true;
    this.cartProduct = [];
    this.getTotalPrice();
    localStorage.setItem("cart", JSON.stringify(this.cartProduct));
  })
    console.log(model);

}
}
