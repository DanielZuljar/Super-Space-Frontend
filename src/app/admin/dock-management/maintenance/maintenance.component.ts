import { Component, input, output } from '@angular/core';
import { Maintenance } from '../../../shared/models/maintenance-model';

@Component({
  selector: 'app-maintenance',
  imports: [],
  templateUrl: './maintenance.component.html',
  styleUrl: './maintenance.component.scss'
})
export class MaintenanceComponent {
  public maintenance = input.required<Maintenance>();
  public cancel = output<number>();

  protected cancelMaintenance(id: number): void {
    this.cancel.emit(id);
  }
}
