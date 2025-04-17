import { reservation } from './reservation-model';
import { Maintenance } from './maintenance-model';

export interface dock {
  id: number;
  dockNummer: number; // Match backend naming
  level: number;
  size: string;
  reservations: reservation[];
  maintenances: Maintenance[];
}
