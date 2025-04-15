import {SpaceShipDTO} from './spaceship-dto-model';

export interface RegisterDTO {
  loginDetails: LoginDTO,
  spaceShipDetails: SpaceShipDTO,
  faction: string
}
