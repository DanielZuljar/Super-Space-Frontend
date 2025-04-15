import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageSelectorComponent } from '../../ui/language-selector/language-selector.component';
import { LoginService } from '../../../../shared/services/login.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslatePipe, LanguageSelectorComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private loginService = inject(LoginService);
  protected loggedIn = this.loginService.getLoggedIn();

  protected onLogout() {
    this.loginService.logout();
  }
}
