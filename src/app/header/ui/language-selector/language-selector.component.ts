import { Component } from '@angular/core';
import { SwitchLanguageComponent } from '../../../switch-language/switch-language.component';

@Component({
  selector: 'app-language-selector',
  imports: [SwitchLanguageComponent],
  templateUrl: './language-selector.component.html',
  styleUrl: './language-selector.component.scss',
})
export class LanguageSelectorComponent {}
