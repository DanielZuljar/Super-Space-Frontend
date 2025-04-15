import {dock} from './dock-model';

export interface maintenance{
  maintenanceId: number;
  dock: dock;
  start_time: Date;
  end_time: Date;
}
