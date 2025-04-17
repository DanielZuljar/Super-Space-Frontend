import { Component, DestroyRef, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import passwordValidator from '../register-form/passwordValidator';
import { LoginService } from '../../../shared/services/login.service';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.scss',
})
export class LoginFormComponent {
  private loginService = inject(LoginService);
  private destroyRef = inject(DestroyRef);
  private router = inject(Router);
  protected failedLogin = false;

  protected loginForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      passwordValidator.passwordValidation,
    ]),
  });

  protected get username() {
    return this.loginForm.controls.username;
  }

  protected get password() {
    return this.loginForm.controls.password;
  }

  protected onSubmit() {
    const subscription = this.loginService
      .login({
        username: this.username.value || '',
        password: this.password.value || '',
      })
      .subscribe({
        next: () => {
          this.router.navigateByUrl('/');
        },
        error: () => {
          this.failedLogin = true;
        },
      });

    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
