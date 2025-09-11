import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AuthResponse } from '../models/authresponse';
import { User } from '../models/user';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:5159/api/Auth'

  constructor(private http: HttpClient, private router: Router) { }

  login(credencials: User): Observable<AuthResponse>{
    return this.http.post<AuthResponse>(this.apiUrl+"/Login", credencials)
    .pipe(
      tap((response) => {
        localStorage.setItem('token', response.token);
      })
    )
  }

  register(credencials: User): Observable<AuthResponse>{
    return this.http.post<AuthResponse>(this.apiUrl+"/Register", credencials)
    .pipe(
      tap((response) => {
        localStorage.setItem('token', response.token);
      })
    )
  }

  logout(): void{
    localStorage.removeItem("token");
    this.router.navigate(['/login']);
  }
}
