import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';

import { routes } from './app.routes';
import {provideTranslateService} from '@ngx-translate/core';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import { AuthorizationInterceptor } from './shared/interceptors/authorization-interceptor';
export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes, withComponentInputBinding()), provideTranslateService({
    defaultLanguage: 'en'
  }),
  provideHttpClient(withInterceptors([
    AuthorizationInterceptor
  ]))]
};
