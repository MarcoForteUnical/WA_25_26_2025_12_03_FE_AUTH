import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {AuthService} from '../../auth/auth.service';

@Component({
  selector: 'app-private',
  imports: [],
  templateUrl: './private.html',
  styleUrl: './private.css',
})
export class PrivateComponent implements OnInit {
  protectedData: string = 'Caricamento...';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    //TODO load data
  }

  //loadData


  onLogout() {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/home']);
      },
      error: (err) => {
        // Spesso il logout riesce anche se la sessione era già scaduta (404/200)
        this.router.navigate(['/home']);
      }
    });
  }
}
