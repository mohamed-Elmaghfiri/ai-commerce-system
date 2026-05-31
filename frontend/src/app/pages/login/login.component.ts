import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  signupForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
  ) {
    this.signupForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }
  onSubmit() {
    if (this.signupForm.invalid) return;

    this.http
      .post('http://localhost:8000/api/auth/login/', this.signupForm.value)
      .subscribe({
        next: (res: any) => {
          console.log('Login success:', res);

          // save token if JWT
          sessionStorage.setItem('token', res.access);
<<<<<<< HEAD
          sessionStorage.setItem('userId', res.user.pk);
          sessionStorage.setItem('username', res.user.username);
=======
>>>>>>> 506711a76825527ec735adf08f6412712ee9476a

          if(res.user.is_superuser) {
            this.router.navigate(['/admin/products']);
          }else{
            this.router.navigate(['/home']);
          }
        },
        error: (err) => {
          console.log('Login error:', err);
          this.errorMessage =
            err.error?.non_field_errors?.[0] || 'Invalid credentials';
        },
      });
  }
}
