import {Profile} from './profile-model';
import {reservation} from './reservation-model';

export interface spaceship{
  spaceshipId: number;
  profile: Profile;
  size: string;
  type: string;
  imageUrl: string;
  dangerous_cargo: boolean;
  reservations: reservation[]
}
