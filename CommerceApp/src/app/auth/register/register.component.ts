import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

// const passwordsMatch: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
//   const password = control.get('password')?.value;
//   const confirmPassword = control.get('confirmPassword')?.value;

//   return password && confirmPassword && password !== confirmPassword
//     ? { passwordsMismatch: true }
//     : null;
// };

const passwordsMatch: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {

  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword
    ? null
    : { passwordsMismatch: true };
};

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  formGroup: FormGroup;
  isSubmitting = false;
  submitError = '';

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.formGroup = this.fb.group({
      fullName: ['', [Validators.required, Validators.pattern(/\S/)]],
      email: ['', [
        Validators.required,
        Validators.email
      ]],
      phoneNumber: ['', [
        Validators.required,
        Validators.maxLength(20),
        Validators.pattern(/^(?=(?:\D*\d){7,15}\D*$)\+?[\d\s().-]+$/)
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(6)
      ]],
      confirmPassword: ['', [
        Validators.required,
        Validators.minLength(6)
      ]],
      address: this.fb.group({
        addressLine1: ['', Validators.required],
        addressLine2: [''],
        city: ['', Validators.required],
        county: ['', Validators.required],
        postalCode: [''],
        country: ['', Validators.required]
      })
    }, { validators: passwordsMatch });
  }

  ngOnInit(): void {
  }

  onSubmit(): void {
    this.submitError = '';
    this.formGroup.markAllAsTouched();

    if (this.formGroup.invalid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.authService.register(this.formGroup.getRawValue()).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: error => {
        console.error('Registration failed', error);
        this.submitError = 'We could not create your account. Please try again.';
        this.isSubmitting = false;
      }
    });
  }
}
