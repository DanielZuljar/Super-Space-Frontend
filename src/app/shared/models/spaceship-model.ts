import { Profile } from './profile-model';
import { reservation } from './reservation-model';

// Use this single consistent interface (remove the duplicate SpaceShip interface)
export interface spaceship {
  id: number; // Changed from spaceshipId to match backend
  name: string;
  profile: Profile;
  size: string;
  type: string;
  image_url: string;
  dangerous_cargo: boolean;
  reservations: reservation[];
}
