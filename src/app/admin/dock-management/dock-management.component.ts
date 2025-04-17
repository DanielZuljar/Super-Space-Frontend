import { Component, DestroyRef, effect, inject, OnInit } from '@angular/core';
import { MaintenanceService } from '../../shared/services/maintenance.service';
import { formatDate } from '@angular/common';
import { DockService } from '../../shared/services/dock.service';
import { dock } from '../../shared/models/dock-model';
import { MaintenanceComponent } from './maintenance/maintenance.component';
import { MaintenanceFormComponent } from './maintenance-form/maintenance-form.component';
import { TranslatePipe } from "@ngx-translate/core";

@Component({
  selector: 'app-dock-management',
    imports: [
        MaintenanceComponent,
        MaintenanceFormComponent,
        TranslatePipe
    ],
  templateUrl: './dock-management.component.html',
  styleUrl: './dock-management.component.scss'
})
export class DockManagementComponent implements OnInit {
  private maintenanceService = inject(MaintenanceService);
  private dockService = inject(DockService);
  private destroyRef = inject(DestroyRef);
  protected allMaintenance = this.maintenanceService.getAllMaintenance();
  protected docks = this.dockService.getAllDocks();
  protected selectedDock: dock | null = null;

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
    this.loadDocks();
  }

  private loadMaintenance() {
    const subscription = this.maintenanceService.loadAllMaintenance().subscribe();

    this.destroyRef.onDestroy(()=>subscription.unsubscribe());
  }

  private loadDocks() {
    const subscription = this.dockService.loadAllDocks().subscribe();

    this.destroyRef.onDestroy(()=>subscription.unsubscribe());
  }

  protected selectDock(id: number) {
    const selectedDock = this.docks()?.find(dock => dock.id === id);
    if (selectedDock) {
      this.selectedDock = selectedDock;
    }
  }

  protected selectedDockMaintenance() {
    return this.allMaintenance().filter(maintenance => maintenance.dock.id  === this.selectedDock?.id);
  }

  protected cancelMaintenance(maintenanceId: number) {
    const subscription = this.maintenanceService.deleteMaintenance(maintenanceId).subscribe();

    this.destroyRef.onDestroy(()=>subscription.unsubscribe());
  }
}
