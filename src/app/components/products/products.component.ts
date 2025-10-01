import { Component, inject } from '@angular/core';
import { ProductServicesService } from '../../../core/services/product-services.service';
import { IProduct } from '../../../core/interfaces/iproduct';
import { CommonModule, CurrencyPipe, NgFor } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [CommonModule, CurrencyPipe, NgFor],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  products:IProduct[]=[];
   private readonly _ProductServicesService = inject(ProductServicesService);
   private readonly _Router = inject(Router);
  ngOnInit(): void {
    this._ProductServicesService.getProducts().subscribe({next:(res)=>{ 
      this.products=res;
      console.log(res);
    },
    error:(err)=>{
      console.log(err);
    }})
  }
 updateProduct(id:number, event: Event){
  event.stopPropagation();  
  event.preventDefault();    
  this._Router.navigate(['/products/updateProduct',id]);
}
 viewProductDetails(id:number){
this._Router.navigate(['/products/productsDetails',id]);
 }
  deleteProduct(id:number,event: Event){
      event.stopPropagation();
        event.preventDefault();
    this._ProductServicesService.deleteProduct(id).subscribe({
     
      next:(res)=>{

        console.log(res);
        this.products=this.products.filter(p=>p.id!==id);
      }
      ,error:(err)=>{
        console.log(err);

      }
    })
  }


}
