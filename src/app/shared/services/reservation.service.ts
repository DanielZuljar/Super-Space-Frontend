import {inject, Injectable, Signal, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, tap} from 'rxjs';
import {environment} from '../../../environments/environment';
import {reservation} from '../models/reservation-model';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private httpClient = inject(HttpClient);
  private reservation = signal<reservation[] | null>(null);
  private userReservations = signal<reservation[] | null>(null);

  public getUserReservation(): Signal<reservation[] | null> {
    return this.reservation.asReadonly();
  }


  public getUserReservations(): Signal<reservation[] | null> {
    return this.userReservations.asReadonly();
  }


  public loadUserReservations(): Observable<reservation[]> {
    return this.httpClient.get<reservation[]>(`${environment.API_URL}/profile/reservations`)
      .pipe(tap(reservations => {
        if (reservations) {
          this.userReservations.set(reservations);
        }
      }));
  }

  public loadUserReservation(): Observable<reservation[]> {
    return this.httpClient.get<reservation[]>(`${environment.API_URL}/profile/reservations`)
      .pipe(tap(reservation => {
        if (reservation) {
          this.reservation.set(reservation);
        }
      }));
  }


  public cancelReservation(reservationId : string | undefined){
    this.httpClient.delete(
      (environment.API_URL + '/profile/cancelReservation/' + reservationId),
    ).subscribe({
      next: () => {
        console.log("Object deleted")
      }
      }
    );
  }

}
