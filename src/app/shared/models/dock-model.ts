import {reservation} from './reservation-model';
import {Maintenance} from './maintenance-model';

export interface dock{
  id: number;
  level: number;
  dockNummer: number;
  size: string;
  reservations: reservation[];
  maintenances: Maintenance[];
}
