import { Component } from '@angular/core';
import {AuthService} from '../../auth/auth.service';
import {Router} from '@angular/router';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css',
  imports: [
    FormsModule
  ]
})
export class LoginComponent {

  username = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  // Questo metodo è chiamato dall'evento (ngSubmit) del form nell'HTML
  onLogin() {
    this.error = '';
    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        this.router.navigate(['/private']);
      },
      error: (err) => {
        this.error = 'Credenziali non valide.';
        console.error('Login Failed', err);
      }
    });
  }
}
