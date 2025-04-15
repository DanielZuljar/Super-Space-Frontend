import { Component, inject } from '@angular/core';
import translationsEN from "../../public/i18n/en.json";
import translationsNL from "../../public/i18n/nl.json";
import { RouterOutlet } from '@angular/router';
import {HeaderComponent} from './header/feature/header/header.component';
import {TranslateService} from '@ngx-translate/core';
import {FooterComponent} from './footer/feature/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'infirfs_groep3_frontend';

  private translateService = inject(TranslateService);

  constructor() {
    this.initialiseTranslateService();
  }

  private initialiseTranslateService() {
    this.translateService.addLangs(['nl', 'en']);
    this.translateService.setTranslation('en', translationsEN)
    this.translateService.setTranslation('nl', translationsNL)
  }
}
