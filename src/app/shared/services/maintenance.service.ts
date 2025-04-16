import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Maintenance } from '../models/maintenance-model';
import { environment } from '../../../environments/environment';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
  })
export class MaintenanceService {

  constructor(private http: HttpClient) { }

  private allMaintenance = signal<Maintenance[]>([])

  public getAllMaintenance() {
    return this.allMaintenance.asReadonly();
  }

  public loadAllMaintenance(){
    return this.http.get<Maintenance[]>(`${environment.API_URL}/maintenance`)
      .pipe(tap(allMaintenance => {
        this.allMaintenance.set(allMaintenance)
        console.log(this.allMaintenance())
      }));
  }
}
