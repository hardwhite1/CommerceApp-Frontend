import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  formGroup: FormGroup;
  isSubmitting = false;
  submitError = '';


  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router

  ) { 
    this.formGroup = this.fb.group({
      email: ['', [
        Validators.email,
        Validators.required
      ]],

      password: ['',[
        Validators.minLength(6),
        Validators.required
      ]],
      rememberMe: [false]

    });

  }

  ngOnInit(): void {
  }

  

  onSubmit(): void {
    if (this.formGroup.invalid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;

    const value = this.formGroup.getRawValue();

    this.authService.login(value)
      .pipe(finalize(() => this.isSubmitting = false))
      .subscribe({
        next: () => {
          this.router.navigate(['/products-list']);
        },
        error: err => {
          console.error('Login failed:', err);
        }
      });
  }

}
