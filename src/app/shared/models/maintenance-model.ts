import {dock} from './dock-model';

export interface Maintenance {
  id: number;
  dock: dock;
  startTime: Date;
  endTime: Date;
}
