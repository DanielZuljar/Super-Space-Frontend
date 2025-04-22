import { effect, inject, Injectable, Signal, signal } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Profile } from '../models/profile-model';
import {Observable, tap, throwError} from 'rxjs';
import { environment } from '../../../environments/environment';
import { SpaceShipDTO } from '../models/dto/spaceship-dto-model';
import { spaceship } from '../models/spaceship-model';
import { LoginService } from './login.service';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private httpClient = inject(HttpClient);
  private profile = signal<Profile | null>(null);
  private loginService = inject(LoginService);
  private isLoggedIn = this.loginService.getLoggedIn();
  private apiUrl = `${environment.API_URL}/spaceships`;

  constructor(private http: HttpClient) {
    effect(() => {
      if (!this.isLoggedIn()) {
        this.profile.set(null);
      }
    });
  }


  public getProfile(): Signal<Profile | null> {
    return this.profile.asReadonly();
  }

  public loadProfile(): Observable<Profile> {
    return this.httpClient.get<Profile>(`${environment.API_URL}/profile`).pipe(
      tap((profile) => {
        if (profile) {
          this.profile.set(profile);
          this.loginService.setIsAdmin(profile.profileRole === 'ADMIN');
        }
      })
    );
  }
  createSpaceship(ship: any): Observable<any> {
    const token = localStorage.getItem('token');
    if (!token) {
      return throwError('No token found in localStorage');
    }
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.httpClient.post('http://localhost:8080/api/spaceship', ship, { headers });
  }


  public setProfile(updatedProfile: Profile): void {
    this.profile.set(updatedProfile);
  }
}
