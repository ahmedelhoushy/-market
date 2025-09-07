import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductsModule } from './products/products-module';
import { SharedModule } from './shared/shared-module';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    ProductsModule,
    SharedModule, ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'E-commerce';
}
