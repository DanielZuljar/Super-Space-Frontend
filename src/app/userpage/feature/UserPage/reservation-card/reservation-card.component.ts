import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-reservation-card',
  imports: [],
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

}
