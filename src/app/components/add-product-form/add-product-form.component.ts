import { Component, inject } from '@angular/core';
import { ProductServicesService } from '../../../core/services/product-services.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './add-product-form.component.html',
  styleUrl: './add-product-form.component.css'
})
export class AddProductFormComponent {
 private _ProductService=inject(ProductServicesService)
   AddNewProduct: FormGroup = new FormGroup({
  Name:new FormControl('',Validators.required),
  ImagePath:new FormControl(null),
  ProductCode:new FormControl('',Validators.required),
  Price:new FormControl('',[Validators.required,Validators.min(1)]),
  MinimumQuantity:new FormControl('',[Validators.required,Validators.min(1)]),
  Category:new FormControl('',Validators.required),
  DiscountRate:new FormControl('',Validators.required),
  imageFile: new FormControl(null),
  
 });
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.AddNewProduct.patchValue({ imageFile: file });
    }
  }
  submitAddNewProduct(){
    const formData: FormData = new FormData();
    formData.append('Name', this.AddNewProduct.get('Name')?.value);
    formData.append('ImagePath', this.AddNewProduct.get('ImagePath')?.value);
    formData.append('ProductCode', this.AddNewProduct.get('ProductCode')?.value);
    formData.append('Price', this.AddNewProduct.get('Price')?.value);
    formData.append('MinimumQuantity', this.AddNewProduct.get('MinimumQuantity')?.value);
    formData.append('Category', this.AddNewProduct.get('Category')?.value);
    formData.append('DiscountRate', this.AddNewProduct.get('DiscountRate')?.value);
    formData.append('imageFile', this.AddNewProduct.get('imageFile')?.value);

    this._ProductService.AddProduct(formData).subscribe({
      next:(res)=>{
        console.log(res);
      }
      ,error:(err)=>{
        console.log(err);
      }
    })
  }
}




