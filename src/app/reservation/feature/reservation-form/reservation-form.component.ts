import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, formatDate } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservationService } from '../../../shared/services/reservation.service';
import { ProfileService } from '../../../shared/services/profile.service';
import { DockService } from '../../../shared/services/dock.service';
import { spaceship } from '../../../shared/models/spaceship-model'; // Use the actual interface
import { dock } from '../../../shared/models/dock-model';
import { Profile } from '../../../shared/models/profile-model';

interface ReservationDTO {
  startTime: string;
  endTime: string;
  dockId: number;
  spaceShipId: number;
}

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservation-form.component.html',
  styleUrls: ['./reservation-form.component.scss'],
})
export class ReservationFormComponent implements OnInit {
  private reservationService = inject(ReservationService);
  private profileService = inject(ProfileService);
  private dockService = inject(DockService);
  successMessage: string = '';

  ships: spaceship[] = []; // Use the actual interface
  docks: dock[] = [];
  availableDocks: dock[] = [];
  selectedShip: spaceship | null = null; // Use the actual interface
  selectedDock: dock | null = null;
  startTime: string = '';
  endTime: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  // Date/time constraints
  minStartTime: string;
  maxStartTime: string;
  minEndTime: string;
  maxEndTime: string;

  constructor() {
    const now = new Date();
    this.minStartTime = this.formatDateTimeLocal(now);

    const maxDate = new Date();
    maxDate.setFullYear(now.getFullYear() + 1);
    this.maxStartTime = this.formatDateTimeLocal(maxDate);

    this.minEndTime = this.minStartTime;
    this.maxEndTime = this.maxStartTime;
  }

  ngOnInit(): void {
    this.loadShips();
  }

  private loadShips(): void {
    const profile = this.profileService.getProfile()();
    if (profile?.spaceShips) {
      this.ships = profile.spaceShips;
      return;
    }

    this.profileService.loadProfile().subscribe({
      next: (profile) => {
        this.ships = profile.spaceShips || [];
      },
      error: (err) => {
        this.errorMessage = 'Failed to load ships';
        console.error(err);
      },
    });
  }

  onDateChange(): void {
    if (this.startTime && this.endTime) {
      this.loadAvailableDocks();
    }
  }

  private loadAvailableDocks(): void {
    const formattedTime = this.formatForDockAvailability(this.startTime);
    this.dockService.getAvailableDocks(formattedTime).subscribe({
      next: (docks) => {
        this.availableDocks = docks;
        // Reset selected dock if it's no longer available
        if (
          this.selectedDock &&
          !this.availableDocks.some((d) => d.id === this.selectedDock?.id)
        ) {
          this.selectedDock = null;
        }
      },
      error: (err) => {
        this.errorMessage = 'Failed to load available docks';
        console.error(err);
      },
    });
  }

  private formatDateTimeLocal(date: Date): string {
    return date.toISOString().slice(0, 16);
  }

  private formatForDockAvailability(dateString: string): string {
    const date = new Date(dateString);
    return date
      .toISOString()
      .replace('T', '_')
      .replace(/\.\d{3}Z$/, '');
  }

  private formatForBackend(dateString: string): string {
    const date = new Date(dateString);
    // Ensure full ISO format with seconds
    return date.toISOString();
  }

  onSubmit(): void {
    if (!this.validateForm()) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = ''; // Reset success message

    if (!this.selectedShip || !this.selectedDock) {
      this.errorMessage = 'Please select both a ship and a dock';
      this.isLoading = false;
      return;
    }

    const reservationData: ReservationDTO = {
      startTime: formatDate(this.startTime, 'yyyy-MM-dd_hh:mm:ss', 'en'),
      endTime: formatDate(this.endTime, 'yyyy-MM-dd_hh:mm:ss', 'en'),
      dockId: this.selectedDock.id,
      spaceShipId: this.selectedShip.id,
    };

    this.reservationService.createReservation(reservationData).subscribe({
      next: (response) => {
        console.log('Reservation created:', response);
        this.successMessage = 'Reservation successfully placed!';
        this.resetForm();
        this.isLoading = false;

        // Clear success message after 5 seconds
        setTimeout(() => {
          this.successMessage = '';
        }, 5000);
      },
      error: (err) => {
        console.error('Reservation error:', err);
        this.errorMessage =
          err.error?.message ||
          err.error?.text || // This will catch the "reservation placed." text
          'Failed to create reservation';
        this.isLoading = false;
      },
    });
  }
  private validateForm(): boolean {
    if (!this.selectedShip) {
      this.errorMessage = 'Please select a ship';
      return false;
    }

    if (!this.selectedDock) {
      this.errorMessage = 'Please select a dock';
      return false;
    }

    if (!this.startTime || !this.endTime) {
      this.errorMessage = 'Please select both start and end times';
      return false;
    }

    const start = new Date(this.startTime);
    const end = new Date(this.endTime);

    if (start >= end) {
      this.errorMessage = 'End time must be after start time';
      return false;
    }

    return true;
  }

  private resetForm(): void {
    this.selectedShip = null;
    this.selectedDock = null;
    this.startTime = '';
    this.endTime = '';
    this.availableDocks = [];
  }

  onStartTimeChange(): void {
    if (this.startTime) {
      this.minEndTime = this.startTime;
      if (this.endTime && new Date(this.endTime) < new Date(this.startTime)) {
        this.endTime = '';
      }
    }
  }
}
