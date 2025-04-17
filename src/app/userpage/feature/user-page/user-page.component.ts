import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';
import {ShipCardComponent} from "./ship-card/ship-card.component";
import { ProfileService } from '../../../shared/services/profile.service';
import { Profile } from '../../../shared/models/profile-model';
import {ReservationCardComponent} from './reservation-card/reservation-card.component';
import {ReservationService} from '../../../shared/services/reservation.service';
import {reservation} from '../../../shared/models/reservation-model';
import {NgIf} from '@angular/common';
import {CreateShipComponent} from '../create-ship/create-ship.component';

@Component({
  selector: 'app-user-page',
  imports: [
    TranslatePipe,
    ReservationCardComponent,
    ShipCardComponent,
    NgIf,
    CreateShipComponent
  ],
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.scss'
})
export class UserPageComponent implements OnInit {
  private profileService = inject(ProfileService);
  private reservationService = inject(ReservationService);
  private destroyRef = inject(DestroyRef);
  protected profile: Profile | null = this.profileService.getProfile()();
  protected reservations: reservation[] | null = this.reservationService.getUserReservation()();

  ngOnInit() {
    const subscription = this.profileService.loadProfile()
      .subscribe({
        next: profile => {
          this.profile = profile;
          console.log(profile);
        }
      })

    const subscription2 = this.reservationService.loadUserReservation()
      .subscribe({
        next: reservation => {
          this.reservations = reservation;
          console.log(reservation);
        }
      })

    this.destroyRef.onDestroy(()=>subscription.unsubscribe());
    this.destroyRef.onDestroy(()=>subscription2.unsubscribe());
  }

  showAddShipForm = false;

  toggleAddShipForm() {
    this.showAddShipForm = !this.showAddShipForm;
  }

  onShipAdded(newShip: any) {
    this.profile?.spaceShips.push(newShip);
    this.showAddShipForm = false;
  }

}
