import { Component } from '@angular/core';
import {NgIf} from '@angular/common';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import passwordValidator from './passwordValidator';

class AuthService {
}

@Component({
  selector: 'app-register-form',
  imports: [
    NgIf,
    ReactiveFormsModule
  ],
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.scss'
})
export class RegisterFormComponent {

  constructor(private router: Router) {
  }

  protected registerForm = new FormGroup({
    "email": new FormControl("", [Validators.required, Validators.email]),
    "password": new FormControl("", [Validators.required, Validators.minLength(8), passwordValidator.passwordValidation]),
    "firstName": new FormControl("", [Validators.required, Validators.minLength(2)]),
    "lastName": new FormControl("", [Validators.required, Validators.minLength(2)]),
  });

  onSubmit() {

    console.log("Submitted!");
    if (this.registerForm.valid) {
    }

    if (this.registerForm.valid) {
      const userData = {
        email: this.registerForm.value.email,
        password: this.registerForm.value.password,
        firstName: this.registerForm.value.firstName,
        lastName: this.registerForm.value.lastName
      };

    }
  }
}
