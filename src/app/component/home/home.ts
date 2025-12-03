import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  // Non è necessaria alcuna proprietà o metodo specifico
  title = 'Pagina Principale (Pubblica)';

  constructor() { }
}
