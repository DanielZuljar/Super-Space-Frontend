import {spaceship} from './spaceship-model';
import {dock} from './dock-model';

export interface reservation{
  spaceship: spaceship;
  dock: dock;
  reservationId: number;
  start_time: Date;
  end_time: Date;
}
