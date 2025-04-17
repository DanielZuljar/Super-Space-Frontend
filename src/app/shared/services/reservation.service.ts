import {inject, Injectable, Signal, signal} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable, tap} from 'rxjs';
import {environment} from '../../../environments/environment';
import {reservation} from '../models/reservation-model';
import { ReservationDTO } from '../models/dto/reservation-dto.model';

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
    return this.httpClient
      .get<reservation[]>(`${environment.API_URL}/reservation/getUpcomingReservations`)
      .pipe(
        tap(res => {
          if (res) this.reservation.set(res);
        })
      );
  }
  private readonly apiUrl = environment.API_URL + '/reservation'; // Ensure this matches your backend path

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
      (`${environment.API_URL}/reservation/${reservationId}`),
    ).subscribe({
      next: () => {
        console.log("Object deleted")
      }
      }
    );
  }

  createReservation(reservationData: ReservationDTO): Observable<any> {
    console.log('Sending payload:', JSON.stringify(reservationData));
    return this.httpClient.post(`${this.apiUrl}/post`, reservationData, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
    });
  }
}
