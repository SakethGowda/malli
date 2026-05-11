import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm: FormGroup;
  message = '';
  error = '';
  showPassword = false;
  isSubmitting = false;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  login() {
    if (this.loginForm.invalid || this.isSubmitting) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.error = '';
    this.message = '';

    const { username, password } = this.loginForm.value;

    this.authService.login(username, password).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);
        this.message = 'Login successful';
        this.isSubmitting = false;
        this.router.navigate(['/home']);
      },
      error: () => {
        this.error = 'Invalid username or password';
        this.isSubmitting = false;
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  useDemoCredentials() {
    this.loginForm.setValue({
      username: 'hr.admin',
      password: 'Admin@IBM123'
    });
    this.error = '';
    this.message = '';
  }
}
