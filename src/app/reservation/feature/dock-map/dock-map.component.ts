import { Component, inject, Input, OnInit, output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { DockService } from '../../../shared/services/dock.service';
import { dock } from '../../../shared/models/dock-model';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-dock-map',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './dock-map.component.html',
  styleUrl: './dock-map.component.scss',
  providers: [DatePipe]
})
export class DockMapComponent implements OnInit {
  @Input() dockLevel?: number;
  public selectDock = output<number>()
  protected docks: dock[] = [];
  private httpClient = inject(HttpClient);
  private translate = inject(TranslateService);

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
    // for (const dock of this.docks) {
    //   if (dock.id === id) {
    //     alert("Dock Id: " + id);
    //     return;
    //   }
    // }
    // this.httpClient.get(
    //   `${environment.API_URL}/dock/gettime/${id}`,
    //   { responseType: 'text' }
    // ).subscribe({
    //   next: (endtime: string) => {
    //     alert(this.translate.instant('dock-map.unavailable') + endtime);
    //   }
    // });
    this.selectDock.emit(id);
  }

  isDockAvailable(id: number): boolean {
    return this.docks.some(dock => dock.id === id);
  }
}
