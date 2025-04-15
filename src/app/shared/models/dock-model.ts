import {reservation} from './reservation-model';
import {maintenance} from './maintenance-model';

export interface dock{
  id: number;
  level: number;
  dockNummer: number;
  size: string;
  reservations: reservation[];
  maintenances: maintenance[];
}
