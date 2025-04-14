import { Routes } from '@angular/router';
import { HomepageComponent } from './home/feature/homepage/homepage.component';
import { ReservationPageComponent } from './reservation/feature/reservation-page/reservation-page.component';
import { LoginFormComponent } from './auth/feature/login-form/login-form.component';

export const routes: Routes = [
  {
    path: '',
    component: HomepageComponent,
  },
  {
    path: 'reservation',
    component: ReservationPageComponent,
  },
  {
    path: 'login',
    component: LoginFormComponent,
  },
];
