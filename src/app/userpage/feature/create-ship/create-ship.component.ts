import { CommonModule } from '@angular/common';
import { ProfileService } from '../../../shared/services/profile.service';
import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-ship',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-ship.component.html',
  styleUrls: ['./create-ship.component.scss'],
})
export class CreateShipComponent implements OnInit {
  @Output() shipAdded = new EventEmitter<any>();
  createShipForm: FormGroup;
  isLoading = false;
  errorMessage: string | null = null;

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
    console.log(this.profileService.getProfile());
    this.createShipForm.get('type')?.valueChanges.subscribe((selectedType) => {
      const dangerousCargoControl = this.createShipForm.get('dangerousCargo');
      if (selectedType === 'trade') {
        dangerousCargoControl?.enable();
        dangerousCargoControl?.setValue(false);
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
          this.shipAdded.emit(newSpaceship);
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
