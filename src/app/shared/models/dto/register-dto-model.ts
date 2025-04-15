import {SpaceShipDTO} from './spaceship-dto-model';
import { LoginDTO } from './login-dto-model';

export interface RegisterDTO {
  loginDetails: LoginDTO,
  spaceShipDetails: SpaceShipDTO,
  faction: string
}
