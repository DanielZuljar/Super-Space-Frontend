import { Component } from '@angular/core';
import {SwitchLanguageComponent} from '../../switch-language/switch-language.component';

@Component({
  selector: 'app-footer',
  imports: [
    SwitchLanguageComponent
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

}
