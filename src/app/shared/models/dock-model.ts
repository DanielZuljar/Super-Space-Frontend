import { reservation } from './reservation-model';
import { maintenance } from './maintenance-model';

export interface dock {
  id: number;
  dockNummer: number; // Match backend naming
  level: number;
  size: string;
  reservations: reservation[];
  maintenances: maintenance[];
}
