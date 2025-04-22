import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProfileService } from '../../../shared/services/profile.service';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-create-ship',
  standalone: true,
  templateUrl: './create-ship.component.html',
  styleUrls: ['./create-ship.component.scss'],
  imports: [ReactiveFormsModule]
})
export class CreateShipComponent implements OnInit {
  createShipForm: FormGroup;
  isLoading = false;
  errorMessage: string | null = null;

  @Output() shipCreated = new EventEmitter<any>();

  constructor(private profileService: ProfileService, private fb: FormBuilder) {
    this.createShipForm = this.fb.group({
      name: ['', Validators.required],
      size: ['S', Validators.required],
      type: ['', Validators.required],
      imageLink: ['', [Validators.required, Validators.pattern('https?://.+')]],
      dangerousCargo: [false],
    });
  }

  ngOnInit(): void {
    this.createShipForm.get('type')?.valueChanges.subscribe((selectedType) => {
      const dangerousCargoControl = this.createShipForm.get('dangerousCargo');
      if (selectedType === 'trade') {
        dangerousCargoControl?.enable();
      } else {
        dangerousCargoControl?.disable();
        dangerousCargoControl?.setValue(false);
      }
    });
  }

  onSubmit(): void {
    if (this.createShipForm.valid) {
      this.isLoading = true;
      this.errorMessage = null;

      const formValue = this.createShipForm.getRawValue();
      const spaceShipDTO = {
        name: formValue.name,
        size: formValue.size,
        type: formValue.type,
        imageUrl: formValue.imageLink,
        dangerousCargo: formValue.dangerousCargo,
      };

      this.profileService.createSpaceship(spaceShipDTO).subscribe({
        next: (newSpaceship) => {
          console.log('Ship added successfully:', newSpaceship);
          this.isLoading = false;
          this.createShipForm.reset({ size: 'S', dangerousCargo: false });
        },
        error: (err) => {
          console.error('Error adding ship:', err);
          this.errorMessage = 'Failed to add ship.';
          this.isLoading = false;
        },
      });
    }
  }
}
