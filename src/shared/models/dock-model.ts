import {reservation} from './reservation-model';
import {maintenance} from './maintenance-model';

export interface dock{
  dockId: number;
  level: number;
  dock_number: number;
  size: string;
  reservations: reservation[];
  maintenances: maintenance[];
}
