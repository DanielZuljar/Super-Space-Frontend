import { Component } from '@angular/core';

@Component({
  selector: 'app-dock-map',
  imports: [],
  templateUrl: './dock-map.component.html',
  styleUrl: './dock-map.component.scss'
})
export class DockMapComponent {
  reserve(size: string, id: number) {
    alert(`Reserving dock ${size}-${id}`);
  }
}
