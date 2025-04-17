import { Component, DestroyRef, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaintenanceService } from '../../../shared/services/maintenance.service';
import { formatDate } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';



@Component({
  selector: 'app-maintenance-form',
  imports: [
    ReactiveFormsModule,
    TranslatePipe
  ],
  templateUrl: './maintenance-form.component.html',
  styleUrl: './maintenance-form.component.scss'
})
export class MaintenanceFormComponent {
  public dockId = input.required<number>();
  private maintenanceService = inject(MaintenanceService);
  private destroyRef = inject(DestroyRef);
  protected maintenanceFrom = new FormGroup({
    startTime: new FormControl('', [Validators.required]),
    endTime: new FormControl('', [Validators.required]),
  });

  protected onSubmit(): void {
    if (!this.maintenanceFrom.valid) {
      return;
    }

    const subscription = this.maintenanceService.postMaintenance({
      startTime: formatDate(this.maintenanceFrom.controls.startTime.value!, 'yyyy-MM-dd_hh:mm:ss', 'en'),
      endTime: formatDate(this.maintenanceFrom.controls.endTime.value!, 'yyyy-MM-dd_hh:mm:ss', 'en'),
      dockId: this.dockId(),
    }).subscribe();

    this.destroyRef.onDestroy(()=>subscription.unsubscribe());
  }
}
