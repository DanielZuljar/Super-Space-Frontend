import {CanMatchFn, RedirectCommand, Router, Routes} from '@angular/router';
import {HomepageComponent} from './home/feature/homepage/homepage.component';
import {ReservationPageComponent} from './reservation/feature/reservation-page/reservation-page.component';
import {LoginFormComponent} from './auth/feature/login-form/login-form.component';
import {RegisterFormComponent} from './auth/feature/register-form/register-form.component';
import {DockMapComponent} from './reservation/feature/dock-map/dock-map.component';
import {UserPageComponent} from './userpage/feature/user-page/user-page.component';
import {CreateShipComponent} from './userpage/feature/create-ship/create-ship.component';
import {AdminPanelComponent} from './admin/admin-panel/admin-panel.component';
import {inject} from '@angular/core';
import {LoginService} from './shared/services/login.service';
import {DockManagementComponent} from './admin/dock-management/dock-management.component';
import {ReservationFormComponent} from './reservation/feature/reservation-form/reservation-form.component';
import { DockDetailsComponent } from './reservation/feature/dock-details/dock-details.component';

const isAdmin: CanMatchFn = (route, segments) => {
  const loginService = inject(LoginService);
  const router = inject(Router);

  if (!loginService.getIsAdmin()()) {
    return new RedirectCommand(router.parseUrl('/'));
  }

  return true
}

const isUser: CanMatchFn = (route, segments) => {
  const loginService = inject(LoginService);
  const router = inject(Router);

  if (!loginService.getLoggedIn()()) {
    return new RedirectCommand(router.parseUrl('/'));
  }

  return true
}



export const routes: Routes = [
  {
    path: '',
    component: HomepageComponent,
  },
  {
    path: 'dockmap',
    component: ReservationPageComponent,
  }, {
    path: 'dock-details/:dockId',
    component: DockDetailsComponent,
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
    canMatch: [isUser]

  },
  {
    path: 'user/add-ship',
    component: CreateShipComponent,
    canMatch: [isUser]
  },
  {
    path: 'admin',
    component: AdminPanelComponent,
    canMatch: [isAdmin]
  },
  {
    path: 'reservationform',
    component: ReservationFormComponent
  },
  {
    path: 'dock-management',
    component: DockManagementComponent,
    canMatch: [isAdmin]
  },

];
