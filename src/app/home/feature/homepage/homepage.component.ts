import { Component, inject } from '@angular/core';
import {RouterLink} from '@angular/router';
import {TranslatePipe} from '@ngx-translate/core';
import { LoginService } from '../../../../shared/services/login.service';

@Component({
  selector: 'app-homepage',
  imports: [
    RouterLink,
    TranslatePipe
  ],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.scss'
})
export class HomepageComponent {
  private loginService = inject(LoginService);
  protected isLoggedIn = this.loginService.getLoggedIn();

}
