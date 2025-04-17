// reservation-page.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DockMapComponent } from '../dock-map/dock-map.component';

@Component({
  selector: 'app-reservation-page',
  imports: [DockMapComponent],
  templateUrl: './reservation-page.component.html',
  styleUrl: './reservation-page.component.scss',
})
export class ReservationPageComponent {
  constructor(private router: Router) {}

  protected navigateToReservationForm() {
    this.router.navigate(['/reservationform']);
  }

  protected navigateToDockDetails(dockId: number) {
    this.router.navigate(['/dock-details', dockId]);
  }
}
