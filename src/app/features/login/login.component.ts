import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  submitted: boolean = false;
  loading: boolean = false;
  error: string = '';
  returnUrl: string = '';
  showPassword: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    // If already logged in, redirect to home
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/']);
    }

    // Get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';

    // Check for remembered email
    const rememberMe = localStorage.getItem('rememberMe');
    if (rememberMe) {
      const currentUser = this.authService.currentUserValue;
      if (currentUser) {
        this.email = currentUser.email;
        this.rememberMe = true;
      }
    }
  }

  onSubmit() {
    this.submitted = true;
    this.error = '';

    // Stop if form is invalid
    if (!this.email || !this.password) {
      return;
    }

    this.loading = true;

    this.authService
      .login({
        email: this.email,
        password: this.password,
        rememberMe: this.rememberMe,
      })
      .subscribe({
        next: (response) => {
          this.loading = false;
          if (response.success) {
            // Navigate to return url or home
            this.router.navigate([this.returnUrl]);
          } else {
            this.error = response.message || 'Login failed. Please try again.';
          }
        },
        error: (err) => {
          this.loading = false;
          this.error =
            err.message || 'An error occurred during login. Please try again.';
          console.error('Login error:', err);
        },
      });
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  resetForm() {
    this.email = '';
    this.password = '';
    this.rememberMe = false;
    this.submitted = false;
    this.error = '';
    this.showPassword = false;
  }
}
