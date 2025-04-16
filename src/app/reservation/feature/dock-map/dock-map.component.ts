import {Component, inject, Input, OnInit} from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { DockService } from '../../../shared/services/dock.service';
import { dock } from '../../../shared/models/dock-model';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';

@Component({
  selector: 'app-dock-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dock-map.component.html',
  styleUrl: './dock-map.component.scss',
  providers: [DatePipe]
})
export class DockMapComponent implements OnInit {
  @Input() dockLevel?: number;
  protected docks: dock[] = [];
  private httpClient = inject(HttpClient);

  constructor(private dockService: DockService, private datePipe: DatePipe) {}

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
        alert("Dock Id: " + id);
        return;
      }
    }
    this.httpClient.get(
      `${environment.API_URL}/dock/gettime/${id}`,
      { responseType: 'text' }
    ).subscribe({
      next: (endtime: string) => {
        alert("Dock is niet beschikbaar tot: " + endtime);
      }
    });

  }

  isDockAvailable(id: number): boolean {
    return this.docks.some(dock => dock.id === id);
  }
}
