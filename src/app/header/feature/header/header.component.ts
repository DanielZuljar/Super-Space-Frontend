import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageSelectorComponent } from '../../ui/language-selector/language-selector.component';
import { LoginService } from '../../../shared/services/login.service';
import {NgIf} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslatePipe, LanguageSelectorComponent, NgIf, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private loginService = inject(LoginService);
  protected loggedIn = this.loginService.getLoggedIn();
  protected isAdmin = this.loginService.getIsAdmin();

  protected onLogout() {
    this.loginService.logout();

  }

  currentSize: string = '16px';

  ngOnInit() {
    const savedSize = localStorage.getItem('fontSize');

    if (savedSize) {

      this.setFontSize(savedSize, false);
    }
  }

  setFontSize(size: string, saveToStorage: boolean = true) {
    this.currentSize = size;

    document.documentElement.style.setProperty('--base-font-size', size);

    if (saveToStorage) {

      localStorage.setItem('fontSize', size);
    }
  }
}
