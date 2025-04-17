import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Maintenance } from '../models/maintenance-model';
import { environment } from '../../../environments/environment';
import { Observable, tap } from 'rxjs';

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

  postMaintenance(param: { startTime: string; endTime: string; dockId: number }) {
    return this.http.post<Maintenance>(`${environment.API_URL}/maintenance`, param)
      .pipe(tap(maintenance => {this.allMaintenance().push(maintenance)}));
  }


  public deleteMaintenance(maintenanceId: number): Observable<string> {
    this.allMaintenance.update(allMaintenance=>allMaintenance.filter(maintenance => maintenance.id !== maintenanceId));

    console.log(this.allMaintenance())
    return this.http.delete(`${environment.API_URL}/maintenance/${maintenanceId}`, {responseType: 'text'});
  }
}
