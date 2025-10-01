import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthServiceService } from '../../../core/services/auth-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private readonly _httpclient = inject(AuthServiceService);
  private readonly _Router = inject(Router);
loginForm:FormGroup=new FormGroup({
  email:new FormControl(null),
  password:new FormControl(null,[Validators.required,Validators.minLength(8),Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_]).{8,}$')
])
})

submitLoginForm()
{
this._httpclient.login(this.loginForm.value).subscribe({next:(res)=>{
  console.log(res);
  localStorage.setItem('token',res.token);
  localStorage.setItem('refreshToken',res.refreshToken);
  localStorage.setItem("expiresOn",res.expiresOn);
  this._Router.navigate(['/products/home']);
},
error:(err)=>{
  console.log(err);
}})
}

}
