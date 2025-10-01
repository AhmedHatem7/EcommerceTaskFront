import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ProductLayoutComponent } from './components/product-layout/product-layout.component';
import { ProductsComponent } from './components/products/products.component';
import { AddProductFormComponent } from './components/add-product-form/add-product-form.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { UpdateProductFormComponent } from './components/update-product-form/update-product-form.component';
import { cantReturnToLoginGuard } from '../core/services/cant-return-to-login-guard.guard';
import { authGuard } from '../core/services/auth.guard';

export const routes: Routes = [
      {path: '', redirectTo: 'login', pathMatch: 'full',title: 'Home'},
      {path :'login',component:LoginComponent,canActivate: [cantReturnToLoginGuard], title: 'Login'},
      {path :'register',component:RegisterComponent, title: 'register'}  , 
     {
  path: 'products',
  component: ProductLayoutComponent,
 
  
  children: [
    { path: 'home', component: ProductsComponent, title: 'Home' },
    { path: 'NewProduct', component: AddProductFormComponent, title: 'New' },
    { path: 'NewProduct', component: AddProductFormComponent, title: 'New' },
    { path: 'productsDetails/:id', component: ProductDetailsComponent, title: 'Product Details' },
    { path: 'updateProduct/:id', component: UpdateProductFormComponent, title: 'update Product ' },
   
  ]
}
];
