import { spaceship } from './spaceship-model';

export interface Profile {
  profileId: number;
  profileRole: string;
  username: string;
  password: string;
  faction: string;
  spaceShips: spaceship[];
}
