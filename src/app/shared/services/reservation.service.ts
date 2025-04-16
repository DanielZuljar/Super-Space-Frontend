import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ReservationDTO } from '../models/dto/reservation-dto.model';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
  private httpClient = inject(HttpClient);
  private readonly apiUrl = environment.API_URL + '/reservation'; // Ensure this matches your backend path

  createReservation(reservationData: ReservationDTO): Observable<any> {
    console.log('Sending payload:', JSON.stringify(reservationData));
    return this.httpClient.post(`${this.apiUrl}/post`, reservationData, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
      }),
    });
  }
}
