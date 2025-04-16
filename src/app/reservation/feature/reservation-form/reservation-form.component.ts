import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { spaceship } from '../../../shared/models/spaceship-model';
import { ProfileService } from '../../../shared/services/profile.service';
import { Profile } from '../../../shared/models/profile-model';
import { BehaviorSubject, Observable, map } from 'rxjs';

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservation-form.component.html',
  styleUrls: ['./reservation-form.component.scss'],
})
export class ReservationFormComponent implements OnInit {
  private profileService = inject(ProfileService);
  private destroyRef = inject(DestroyRef);

  protected profile: Profile | null = this.profileService.getProfile()();

  ngOnInit() {
    this.setTimeLimits();

    const subscription = this.profileService.loadProfile().subscribe({
      next: (profile) => {
        this.profile = profile;
        console.log('Profile loaded:', profile);
        console.log(profile.spaceShips);
      },
    });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  minStartTime: string = '';
  minEndTime: string = '';
  maxStartTime: string = '';
  maxEndTime: string = '';

  setTimeLimits() {
    const now = new Date();
    const maxTime = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    this.minStartTime = this.formatDate(now);
    this.maxStartTime = this.formatDate(maxTime);
    this.minEndTime = this.minStartTime;
    this.maxEndTime = this.maxStartTime;
  }

  formatDate(date: Date): string {
    return date.toISOString().slice(0, 16);
  }

  validateTimes() {
    const startInput = document.getElementById(
      'start-time'
    ) as HTMLInputElement;
    const endInput = document.getElementById('end-time') as HTMLInputElement;

    if (startInput.value && endInput.value) {
      const startTime = new Date(startInput.value);
      const endTime = new Date(endInput.value);

      if (endTime <= startTime) {
        endInput.setCustomValidity('End time must be after start time');
      } else {
        endInput.setCustomValidity('');
      }

      const now = new Date();
      const maxTime = new Date(now.getTime() + 24 * 60 * 60 * 1000);

      if (startTime < now || startTime > maxTime) {
        startInput.setCustomValidity(
          'Reservation must be within the next 24 hours'
        );
      } else {
        startInput.setCustomValidity('');
      }

      if (endTime < now || endTime > maxTime) {
        endInput.setCustomValidity(
          'Reservation must be within the next 24 hours'
        );
      } else {
        endInput.setCustomValidity('');
      }
    }
  }
}
