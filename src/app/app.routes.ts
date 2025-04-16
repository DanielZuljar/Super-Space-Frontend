import { Routes } from '@angular/router';
import { HomepageComponent } from './home/feature/homepage/homepage.component';
import { ReservationPageComponent } from './reservation/feature/reservation-page/reservation-page.component';
import { LoginFormComponent } from './auth/feature/login-form/login-form.component';
import { RegisterFormComponent } from './auth/feature/register-form/register-form.component';
import { DockMapComponent } from './reservation/feature/dock-map/dock-map.component';
import { UserPageComponent } from './userpage/feature/user-page/user-page.component';
import { CreateShipComponent } from './userpage/feature/create-ship/create-ship.component';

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
    path: 'dockmap',
    component: DockMapComponent,
  },
  {
    path: 'login',
    component: LoginFormComponent,
  },
  {
    path: 'register',
    component: RegisterFormComponent,
  },
  {
    path: 'user',
    component: UserPageComponent,
  },
  {
    path: 'user/add-ship',
    component: CreateShipComponent,
  },
];
