import {Component, inject, Input, OnInit} from '@angular/core';
import { DockService } from '../../../shared/services/dock.service';
import { dock } from '../../../shared/models/dock-model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-dock-map',
  imports: [],
  templateUrl: './dock-map.component.html',
  styleUrl: './dock-map.component.scss',
  providers: [DatePipe]
})
export class DockMapComponent implements OnInit {
  @Input() dockLevel? : number;
  constructor(private dockService: DockService, private datePipe : DatePipe) {}
  protected docks: dock[] = [];




  ngOnInit(): void {
    const currentDate = this.datePipe.transform(new Date(), 'yyyy-MM-dd_HH:mm:ss') ?? '';
    console.log(currentDate)



    this.dockService.getAvailableDocks(currentDate).subscribe({
      next: (docks) => {
        this.docks = docks;
        console.log(this.docks)
      },
      error: (error) => {
        console.error('Error fetching docks:', error);
      },
    })
  }

  reserve(id: number) {
    for (const dock of this.docks) {
      console.log(dock.id)
      if (dock.id === id) {
        alert(" Dock Id: " + id);
      }
    }

  }

}
