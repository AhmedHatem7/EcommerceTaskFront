import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductServicesService } from '../../../core/services/product-services.service';
import { IProduct } from '../../../core/interfaces/iproduct';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {
  product!:IProduct
 private _ActivatedRouter = inject(ActivatedRoute);
 private readonly _ProductServicesService = inject(ProductServicesService);
 ngOnInit(): void {
  
  this._ActivatedRouter.paramMap.subscribe(params=>{
    console.log(params.get('id'));
    const id=params.get('id');
    this._ProductServicesService.getProductDetails(Number(id)).subscribe(
      {
        next:(res)=>
          {
      console.log(res);
      this.product=res;
    }
    ,error:(err)=>{
      console.log(err);
    }})
  });
 }
}
