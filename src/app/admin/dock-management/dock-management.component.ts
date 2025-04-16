import { Component, DestroyRef, effect, inject, OnInit } from '@angular/core';
import { MaintenanceService } from '../../shared/services/maintenance.service';
import { DatePipe, formatDate } from '@angular/common';

@Component({
  selector: 'app-dock-management',
  imports: [
    DatePipe
  ],
  templateUrl: './dock-management.component.html',
  styleUrl: './dock-management.component.scss'
})
export class DockManagementComponent implements OnInit {
  private maintenanceService = inject(MaintenanceService);
  private destroyRef = inject(DestroyRef);
  protected allMaintenance = this.maintenanceService.getAllMaintenance();

  constructor() {
    effect(() => {
      const maintenance = this.allMaintenance()[0];
      if (maintenance) {
        console.log(formatDate(maintenance.startTime, "yyyy-mm-dd", "en"));
      }

    });
  }

  ngOnInit() {
    this.loadMaintenance();
  }

  private loadMaintenance() {
    const subscription = this.maintenanceService.loadAllMaintenance().subscribe();

    this.destroyRef.onDestroy(()=>subscription.unsubscribe());
  }
}
