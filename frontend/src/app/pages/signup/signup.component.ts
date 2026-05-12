import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
})
export class SignupComponent {
  signupForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    this.signupForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password1: ['', Validators.required],
      password2: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.signupForm.invalid) return;

    // Password validation
    if (this.signupForm.value.password1 !== this.signupForm.value.password2) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    this.errorMessage = '';

    this.http
      .post(
        'http://127.0.0.1:8000/api/auth/registration/',
        this.signupForm.value,
      )
      .subscribe({
        next: (res) => {
          console.log('Success:', res);
        },
        error: (err) => {
          console.log('Error:', err);
          this.errorMessage = err.error?.message || 'Signup failed';
        },
      });
  }
}
