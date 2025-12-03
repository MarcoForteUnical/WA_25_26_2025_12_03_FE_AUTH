
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators'; // Usiamo tap solo per flip-flop

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/api';

  // *** STATO SEMPLICE ***
  // Variabile per tracciare lo stato dopo l'ultima operazione
  private isLoggedIn: boolean = false;

  constructor(private http: HttpClient) {}

  // Getter semplice per lo stato attuale
  isLoggedInSnapshot(): boolean {
    return this.isLoggedIn;
  }

  // --- FUNZIONI API ---

  login(username: string, password: string): Observable<any> {
    const body = new URLSearchParams();
    body.set('username', username);
    body.set('password', password);
    const headers = new HttpHeaders({'Content-Type': 'application/x-www-form-urlencoded'});

    return this.http.post(`${this.baseUrl}/login`, body.toString(), {
      headers: headers,
      withCredentials: true
    }).pipe(
      // Se il login ha successo (BE invia 200), aggiorna lo stato e salva il cookie
      tap(() => this.isLoggedIn = true)
    );
  }

  // Endpoint dedicato alla verifica dello stato della sessione lato BE
  checkAuthStatus(): Observable<boolean> {
    // Chiama l'endpoint dedicato che restituisce 200 (OK) o 401 (Unauthorized)
    return this.http.get(`${this.baseUrl}/check-auth`, {
      withCredentials: true
    }).pipe(
      // Se 200 OK, l'utente è loggato
      map(() => {
        this.isLoggedIn = true;
        return true;
      }),
      // Se 401 o altro errore, non è loggato
      catchError(() => {
        this.isLoggedIn = false;
        return of(false);
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.baseUrl}/logout`, null, {
      withCredentials: true
    }).pipe(
      // Dopo il logout, lo stato è falso
      tap(() => this.isLoggedIn = false)
    );
  }
}
