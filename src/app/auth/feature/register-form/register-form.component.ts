import { Component } from '@angular/core';
import {NgIf} from '@angular/common';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import passwordValidator from './passwordValidator';
// import {LoginService} from '../../../../shared/services/login.service';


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


  // constructor(private router: Router, private loginService: LoginService) {
  // }


  protected registerForm = new FormGroup({
    "password": new FormControl("", [Validators.required, Validators.minLength(10), passwordValidator.passwordValidation]),
    "username": new FormControl("", [Validators.required, Validators.minLength(2)]),

  });

  get firstName() {
    return this.registerForm.get("username")
  }

  onSubmit() {

    console.log("Submitted!");
    if (this.registerForm.valid) {
    }

    if (this.registerForm.valid) {
      const userData = {

        password: this.registerForm.value.password,
        username: this.registerForm.value.username,

      };

      //   this.loginService.register(userData).subscribe({
      //     next: (response) => {
      //       console.log("User registered successfully:", response);
      //       this.router.navigate(['/user']);
      //     },
      //     error: (error) => {
      //       console.error("registration error:", error);
      //     }
      //   });
      //
      //   this.registerForm.reset();
      // }
    }

  }
}



