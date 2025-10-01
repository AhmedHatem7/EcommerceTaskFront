import { Component, inject } from '@angular/core';
import { AuthServiceService } from '../../../core/services/auth-service.service';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  private readonly _httpclient = inject(AuthServiceService);
  private readonly _Router = inject(Router);
  RegisterForm: FormGroup = new FormGroup({
  email: new FormControl('', [
    Validators.required,
    Validators.email,
    Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
  ]),
  userName: new FormControl('', [
    Validators.required,
    Validators.minLength(3)
  ]),
  confirmPassword: new FormControl('', Validators.required),
  password: new FormControl('', [
    Validators.required,
    Validators.minLength(8),
    Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_]).{8,}$')
  ])
}, { validators: this.passwordsMatchValidator });


  passwordsMatchValidator(formGroup: AbstractControl): ValidationErrors | null {
    const password = formGroup.get('password')?.value;
    const confirmPassword = formGroup.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }


  constructor() { }
submitRegisterForm(){
  this._httpclient.register(this.RegisterForm.value).subscribe({next:(res)=>{
    console.log(res);
    this._Router.navigate(['/login']);
  },
  error:(err)=>{
    console.log(err);
  }
})
}
}
