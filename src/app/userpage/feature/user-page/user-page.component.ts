import { Component } from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';
import {ShipCardComponent} from "../UserPage/ship-card/ship-card.component";

@Component({
  selector: 'app-user-page',
    imports: [
        TranslatePipe,
        ShipCardComponent
    ],
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.scss'
})
export class UserPageComponent {

}
