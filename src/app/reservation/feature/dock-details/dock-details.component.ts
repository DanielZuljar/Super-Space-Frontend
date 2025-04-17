import { Component, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { DockService } from '../../../shared/services/dock.service';
import { DatePipe, NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dock-details',
  imports: [
    DatePipe,
    NgIf
  ],
  templateUrl: './dock-details.component.html',
  styleUrl: './dock-details.component.scss'
})
export class DockDetailsComponent implements OnInit {
  public dockId = input.required<string>();
  private router = inject(Router);
  private dockService = inject(DockService);
  private destroyRef = inject(DestroyRef)
  protected nextAvailable = signal<string | null>(null);
  protected dangerousCargo = false;
  protected available = false;

  ngOnInit(): void {
    this.loadNextAvailable();
  }

  private loadNextAvailable(): void {
    const subscription =  this.dockService.getNextAvailable(Number(this.dockId()))
    .subscribe(available => {
      if (available === 'Dangerous cargo') {
        this.dangerousCargo = true;
      } else if (available === 'Available') {
        this.available = true;
      } else {
        this.nextAvailable.set(available);
      }

    });

    this.destroyRef.onDestroy(()=>subscription.unsubscribe());
  }

  protected navigateToReservationForm() {
    this.router.navigate(['/reservationform']);
  }

  protected navigateToDockMap() {
    this.router.navigate(['/dockmap']);
  }
}
