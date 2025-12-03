import { Routes } from '@angular/router';
import {HomeComponent} from './component/home/home';
import { LoginComponent } from './commons/login/login';
import {PrivateComponent} from './component/private/private';
import {AuthGuard} from './auth/auth-guard';

export const routes: Routes = [

  // 1. Rotta Pubblica: Home
  { path: 'home', component: HomeComponent },

  // 2. Rotta Pubblica: Login
  { path: 'login', component: LoginComponent },

  // 3. Rotta Protetta: Area Riservata
  {
    path: 'private',
    component: PrivateComponent,     canActivate: [AuthGuard]
  },

  // Rotta di default: reindirizza la root (/) a /home
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  // Rotta Catch-all: gestisce qualsiasi percorso non definito
  { path: '**', redirectTo: '/home' }
];
