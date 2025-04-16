// admin-panel.component.ts
import {Component, OnInit, inject, Signal} from '@angular/core';
import { LoginService } from '../../shared/services/login.service';
import {NgForOf, NgIf} from '@angular/common';
import {TranslatePipe} from '@ngx-translate/core';
import {RouterLink} from '@angular/router';
import {DockManagementComponent} from '../dock-management/dock-management.component';
import {ReservationService} from '../../shared/services/reservation.service';
import {reservation} from '../../shared/models/reservation-model';

@Component({
  selector: 'app-admin-panel',
  templateUrl: './admin-panel.component.html',
  imports: [
    NgIf,
    TranslatePipe,
    RouterLink,
    NgForOf
  ],
  styleUrls: ['./admin-panel.component.scss']
})
export class AdminPanelComponent implements OnInit {
  loginService = inject(LoginService);
  reservationService = inject(ReservationService);

  reservations: Signal<reservation[] | null> = this.reservationService.getUserReservation();
  isAdmin = this.loginService.getIsAdmin();

  ngOnInit(): void {
    if (!this.loginService.getIsAdmin()()) {
      alert("You are not authorized to view this page.");
      window.location.href = '/';
    }
  }

  loadAllReservations(): void {
    this.reservationService.loadUserReservations().subscribe();
  }

  protected readonly DockManagementComponent = DockManagementComponent;
}
