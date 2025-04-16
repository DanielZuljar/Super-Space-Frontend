import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { dock } from '../models/dock-model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DockService {
  constructor() {}
  private httpClient = inject(HttpClient);
  private availableDocks = signal<dock[] | null>(null);

  public getAvailableDocks(time: string): Observable<dock[]> {
    return this.httpClient
      .get<dock[]>(`${environment.API_URL}/dock/${time}`)
      .pipe(
        tap((availableDocks) => {
          if (availableDocks) {
            this.availableDocks.set(availableDocks);
          }
        })
      );
  }
}
