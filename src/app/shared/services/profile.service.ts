import { inject, Injectable, Signal, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Profile } from '../models/profile-model';
import { Observable, tap } from 'rxjs';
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
  private apiUrl = `${environment.API_URL}/spaceships`;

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
  createSpaceship(spaceShipDTO: spaceship) {
    return this.httpClient.post('http://localhost:8080/spaceship', spaceShipDTO);
  }
  public setProfile(updatedProfile: Profile): void {
    this.profile.set(updatedProfile);
  }
}
