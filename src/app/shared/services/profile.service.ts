import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Profile } from '../models/profile-model';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private httpClient = inject(HttpClient);
  private profile = signal<Profile | null>(null);

  public loadProfile(): Observable<Profile> {
    return this.httpClient.get<Profile>(`${this.httpClient}/profile`)
      .pipe(tap(profile => {
        if (profile) {
          this.profile.set(profile);
        }
      }));
  }

}
