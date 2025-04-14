import { Routes } from '@angular/router';
import {HomepageComponent} from './home/feature/homepage/homepage.component';
import {ReservationPageComponent} from './reservation/feature/reservation-page/reservation-page.component';

export const routes: Routes = [
  {
    path: "",
    component: HomepageComponent
  },
  {
    path: "reservation",
    component: ReservationPageComponent
  }
];
