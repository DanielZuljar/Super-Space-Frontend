import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { RegisterDTO } from '../../../shared/models/dto/register-dto-model';
import { LoginService } from '../../../shared/services/login.service';
import { NgIf } from '@angular/common';
import {Router} from '@angular/router';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-register-form',
  templateUrl: './register-form.component.html',
  imports: [
    ReactiveFormsModule,
    NgIf,
    TranslatePipe
  ],
  styleUrls: ['./register-form.component.scss'],
  standalone: true
})
export class RegisterFormComponent implements OnInit {
  registerForm!: FormGroup;
  router = inject(Router)

  constructor(private formBuilder: FormBuilder, private loginService: LoginService) {}

  ngOnInit(): void {
    this.registerForm = this.formBuilder.group({
      loginDetails: this.formBuilder.group({
        username: ['', Validators.required],
        password: ['', [
          Validators.required,
          Validators.minLength(8)
        ]]
      }),

      faction: new FormControl('', [Validators.required]),
      spaceShipDetails: this.formBuilder.group({
        name: ['', Validators.required], // Added ship name field
        size: ['S'], // default value
        type: ['', Validators.required],
        imageUrl: ['', Validators.required],
        dangerousCargo: [false]
      })
    });
  }

  registerUser(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const dto: RegisterDTO = this.registerForm.value;

    // feedback
    console.log('Sending registration data:', dto);

    this.loginService.register(dto).subscribe({
      next: (res) => {
        console.log('Registration successful:', res);
        this.router.navigate(['/']);
        // feedback
      },
      error: (err) => {
        console.error('Registration failed:', err);
        // Add error handling here
      }
    });
  }
}
