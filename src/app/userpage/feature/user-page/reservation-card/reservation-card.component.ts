import {Component, inject, Input} from '@angular/core';
import {reservation} from '../../../../shared/models/reservation-model';
import {ReservationService} from '../../../../shared/services/reservation.service';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-reservation-card',
  imports: [
    TranslatePipe
  ],
  templateUrl: './reservation-card.component.html',
  styleUrl: './reservation-card.component.scss'
})
export class ReservationCardComponent {
  @Input() reservationNumber? : string;
  @Input() startTime? : Date;
  @Input() endTime? : Date;
  @Input() shipImg? : string;
  @Input() shipId? : number;
  @Input() dockNumber? : number;
  @Input() dockLevel? : number;
  @Input() dockSize? : string;

  @Input() reservation!: reservation;

  private reservationService = inject(ReservationService)

  protected cancelReservation(reservationNumber: string | undefined){
    this.reservationService.cancelReservation(reservationNumber)
    window.location.reload();
  }

}
