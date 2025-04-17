import {HttpHandlerFn, HttpRequest} from '@angular/common/http';
import {inject} from '@angular/core';
import {LoginService} from '../services/login.service';
import { environment } from '../../../environments/environment';

export function AuthorizationInterceptor(request: HttpRequest<any>, next: HttpHandlerFn): any {
  const loginService = inject(LoginService);

  if (request.url.startsWith(`${environment.API_URL}/auth`) || request.url.startsWith(`${environment.API_URL}/dock`)) {
    return next(request);
  }

  if (!loginService.isLoggedIn()) {
    return next(request);
  }

  const token = loginService.getToken()();

  if (!token) {
    return next(request);
  }

  const newRequest = request.clone({
    headers: request.headers.set('Authorization', 'Bearer ' + token)
  })

  return next(newRequest);
}
