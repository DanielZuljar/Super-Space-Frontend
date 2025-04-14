import {profile} from './profile-model';
import {reservation} from './reservation-model';

export interface spaceship{
  spaceshipId: number;
  profile: profile;
  size: string;
  type: string;
  image_url: string;
  dangerous_cargo: boolean;
  reservations: reservation[]
}
