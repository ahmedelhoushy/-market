import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [ CommonModule , FormsModule , RouterModule] ,
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
 @Input() data:any={ }
 @Output() item = new EventEmitter()
 addButton:boolean = false;
 amount:number = 1

 add(){
this.item.emit({item:this.data , quantity:this.amount} )
 }
}
