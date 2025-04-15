import { inject, Injectable, Signal, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Profile } from '../models/profile-model';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private httpClient = inject(HttpClient);
  private profile = signal<Profile | null>(null);

  public getProfile(): Signal<Profile | null> {
    return this.profile.asReadonly();
  }

  public loadProfile(): Observable<Profile> {
    return this.httpClient.get<Profile>(`${environment.API_URL}/profile`)
      .pipe(tap(profile => {
        if (profile) {
          this.profile.set(profile);
        }
      }));
  }

}
