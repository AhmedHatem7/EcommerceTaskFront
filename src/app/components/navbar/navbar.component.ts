import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
   private _Router = inject(Router);
sginOut(){
  console.log("first")
 localStorage.removeItem('token');
 localStorage.removeItem('refreshToken');
 localStorage.removeItem('expiresOn');
 this._Router.navigate(['/login'])
}
}
