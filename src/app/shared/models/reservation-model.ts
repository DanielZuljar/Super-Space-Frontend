import {spaceship} from './spaceship-model';
import {dock} from './dock-model';

export interface reservation{
  spaceShip: spaceship;
  dock: dock;
  id: number;
  startTime: Date;
  endTime: Date;
}
