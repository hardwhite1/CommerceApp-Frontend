import { Component, OnInit } from '@angular/core';
import {
    FormBuilder,
    FormGroup,
    Validators
} from '@angular/forms';

@Component({
  selector: 'app-password-reset',
  templateUrl: './password-reset.component.html',
  styleUrls: ['./password-reset.component.css']
})
export class PasswordResetComponent {

    formGroup: FormGroup;
    isSubmitting = false;

    constructor(private fb: FormBuilder) {

        this.formGroup = this.fb.group({
            email: ['', [
                Validators.required,
                Validators.email
            ]]
        });

    }

    onSubmit(): void {

        if (this.formGroup.invalid) {
            this.formGroup.markAllAsTouched();
            return;
        }

        const email = this.formGroup.get('email')?.value;

        console.log('Password reset requested for:', email);

        // Integrate the backend password-reset endpoint here.
    }
}
