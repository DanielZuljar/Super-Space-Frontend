import { dock } from '../dock-model';
import { spaceship } from '../spaceship-model';

export interface ReservationDTO {
  startTime: string;
  endTime: string;
  dockId: number;
  spaceShipId: number;
}
