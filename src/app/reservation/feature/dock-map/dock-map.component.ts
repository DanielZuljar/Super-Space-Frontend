import {Component, Input, OnInit} from '@angular/core';
import { DockService } from '../../../shared/services/dock.service';
import { dock } from '../../../shared/models/dock-model';

@Component({
  selector: 'app-dock-map',
  imports: [],
  templateUrl: './dock-map.component.html',
  styleUrl: './dock-map.component.scss',
})
export class DockMapComponent implements OnInit {
  @Input() dockLevel? : number;
  constructor(private dockService: DockService) {}
  protected docks: dock[] = [];

  ngOnInit(): void {
    console.log(
      this.dockService.getAvailableDocks('2027-12-25_14:30:00').subscribe({
        next: (docks) => {
          this.docks = docks;
          console.log('Docks:', this.docks);
        },
        error: (error) => {
          console.error('Error fetching docks:', error);
        },
      })
    );
  }

  reserve(size: string, id: number) {
    alert(`Reserving dock ${size}-${id}`);
  }
}
