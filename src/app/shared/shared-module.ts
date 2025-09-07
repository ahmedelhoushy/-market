import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { SpinnerComponent } from './components/spinner/spinner.component';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    HeaderComponent,
    HttpClientModule,
    SpinnerComponent,
    FormsModule

  ],
  exports: [
    HeaderComponent,
    SpinnerComponent,
    FormsModule,
   CommonModule
  ]
})
export class SharedModule { }
