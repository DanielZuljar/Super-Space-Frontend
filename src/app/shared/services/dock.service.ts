import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Signal, signal } from '@angular/core';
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
  private allDocks = signal<dock[] | null>(null);

  public getAllDocks(): Signal<dock[] | null> {
    return this.allDocks.asReadonly();
  }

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

  public loadAllDocks(): Observable<dock[]> {
    return this.httpClient.get<dock[]>(`${environment.API_URL}/dock`)
      .pipe(
        tap((availableDocks) => {
          if (availableDocks) {
            this.allDocks.set(availableDocks);
          }
        })
      );
  }

  public getNextAvailable(dockId: number): Observable<string> {
    return this.httpClient.get(
      `${environment.API_URL}/dock/gettime/${dockId}`,
      { responseType: 'text' }
    )
  }

}
