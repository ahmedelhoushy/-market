import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Products } from '../../service/products';
import { SpinnerComponent } from "../../../shared/components/spinner/spinner.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detailes',
  imports: [SpinnerComponent , CommonModule ],
  templateUrl: './product-detailes.component.html',
  styleUrl: './product-detailes.component.css'
})
export class ProductDetailesComponent {
  id:any;
  data:any={}
  loading:boolean=false
constructor(private route:ActivatedRoute , private service:Products) {
  this.id =this.route.snapshot.paramMap.get('id');

}

ngOnInit(): void {
  this.getProductDetails();
}
getProductDetails() {
  this.loading=true;
  this.service.getProductsById(this.id).subscribe(res =>{
    this.loading=false;
this.data=res;
  } , error => {
    alert(error + 'Failed to get product')
    this.loading=false;
  })
}
}
