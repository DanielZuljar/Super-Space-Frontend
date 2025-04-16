import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-ship-card',
  imports: [],
  templateUrl: './ship-card.component.html',
  styleUrl: './ship-card.component.scss'
})
export class ShipCardComponent {
  @Input() ShipName? : string;
  @Input() ShipSize? : string;
  @Input() ShipType? : string;
  @Input() ShipImg? : string;
  @Input() ShipId? : number;



}
