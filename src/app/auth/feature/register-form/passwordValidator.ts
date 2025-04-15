import {AbstractControl, ValidationErrors} from '@angular/forms';

function passwordValidation(control: AbstractControl): ValidationErrors | null {

  const password = control.value;

  const hasUpperCase = /[A-Z]/.test(password);
  const lowercase = /[a-z]/.test(password);
  const hasNumberCharacters = /[0-9]/.test(password);
  const hasSpecialCharacters = /[!_.?]/.test(password);

  const validPassword = hasUpperCase && lowercase && hasNumberCharacters && hasSpecialCharacters;

  const validationErrors = {
    hasUpperCase: !hasUpperCase,
    lowercase: !lowercase,
    hasNumberCharacters: !hasNumberCharacters,
    hasSpecialCharacters: !hasSpecialCharacters,
  }

  return validPassword ? null : validationErrors;

}

function passwordMatch(control: AbstractControl): ValidationErrors | null {
  if (!control.parent) return null;

  const password = control.parent.get('password')?.value;
  const confirmPassword = control.value;

  if (!password || !confirmPassword) return null;

  return password === confirmPassword ? null : { mismatch: true };
}

const passwordValidators = {
  passwordValidation,
  passwordMatch,
};

export  default passwordValidators;
