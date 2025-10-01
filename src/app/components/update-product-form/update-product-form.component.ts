import { Component, inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductServicesService } from '../../../core/services/product-services.service';
import { IProduct } from '../../../core/interfaces/iproduct';

@Component({
  selector: 'app-update-product-form',
  templateUrl: './update-product-form.component.html',
  styleUrls: ['./update-product-form.component.css'],
  imports: [ReactiveFormsModule]
})
export class UpdateProductFormComponent implements OnInit {
  private _ActivatedRouter = inject(ActivatedRoute);
  private _ProductServicesService = inject(ProductServicesService);
  private _Router = inject(Router);

  product!: IProduct;

  updateForm: FormGroup = new FormGroup({
    Name: new FormControl('', Validators.required),
    ProductCode: new FormControl('', Validators.required),
    Category: new FormControl('', Validators.required),
    Price: new FormControl('', [Validators.required, Validators.min(1)]),
    MinimumQuantity: new FormControl('', [Validators.required, Validators.min(1)]),
    DiscountRate: new FormControl('', Validators.required),
    imageFile: new FormControl(null),
  });

  ngOnInit(): void {
    this._ActivatedRouter.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this._ProductServicesService.getProductDetails(id).subscribe({
        next: (res: IProduct) => {
          this.product = res;
          // Fill the form with product data
          this.updateForm.patchValue({
            Name: res.name,
            ProductCode: res.productCode,
            Category: res.category,
            Price: res.price,
            MinimumQuantity: res.minimumQuantity,
            DiscountRate: res.discountRate
          });
        },
        error: err => console.log(err)
      });
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) this.updateForm.patchValue({ imageFile: file });
  }

  submitUpdate() {
    const formData = new FormData();
    Object.keys(this.updateForm.value).forEach(key => {
      formData.append(key, this.updateForm.get(key)?.value);
    });

    this._ProductServicesService.UpdateProduct(this.product.id, formData).subscribe({
      next: res => {
        console.log(res);
        this._Router.navigate(['/products']); // الرجوع لقائمة المنتجات بعد التحديث
      },
      error: err => console.log(err)
    });
  }
}
