import { dock } from '../dock-model';
import { spaceship } from '../spaceship-model';

export interface ReservationDTO {
  startTime: string;
  endTime: string;
  dock: dock;
  spaceship: spaceship;
}
