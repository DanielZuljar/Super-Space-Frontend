// login.service.ts
import { inject, Injectable, Signal, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginResponse } from '../models/login-response-model';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RegisterDTO } from '../models/dto/register-dto-model';
import { LoginDTO } from '../models/dto/login-dto-model';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private httpClient = inject(HttpClient);
  private loggedIn = signal<boolean>(false);
  private token = signal<string | null>(null);
  private isAdmin = signal<boolean>(false);

  constructor() {
    this.loadTokenFromLocalStorage();
  }

  public isLoggedIn(): boolean {
    return this.loggedIn();
  }

  public getLoggedIn() {
    return this.loggedIn.asReadonly();
  }

  public getToken(): Signal<string | null> {
    return this.token.asReadonly();
  }

  public getIsAdmin() {
    return this.isAdmin.asReadonly();
  }

  public login(loginDTO: LoginDTO): Observable<LoginResponse> {
    return this.httpClient
      .post<LoginResponse>(`${environment.API_URL}/auth/login`, loginDTO)
      .pipe(
        tap((loginResponse) => {
          if (loginResponse) {
            this.setToken(loginResponse.token);
            this.isAdmin.set(loginResponse.isAdmin);
          }
        })
      );
  }

  public register(registerDTO: RegisterDTO): Observable<LoginResponse> {
    return this.httpClient
      .post<LoginResponse>(`${environment.API_URL}/auth/register`, registerDTO)
      .pipe(
        tap((loginResponse) => {
          if (loginResponse) {
            this.setToken(loginResponse.token);
          }
        })
      );
  }

  public logout(): void {
    this.token.set(null);
    localStorage.removeItem('token');
    this.loggedIn.set(false);
    this.isAdmin.set(false);
  }

  private loadTokenFromLocalStorage(): void {
    const tokenFromLocalStorage = localStorage.getItem('token');
    if (tokenFromLocalStorage) {
      this.setToken(tokenFromLocalStorage);
    }
  }

  private setToken(token: string): void {
    this.token.set(token);
    localStorage.setItem('token', token);
    this.loggedIn.set(true);
  }

  setIsAdmin(isAdmin: boolean) {
    this.isAdmin.set(isAdmin);
  }
}
