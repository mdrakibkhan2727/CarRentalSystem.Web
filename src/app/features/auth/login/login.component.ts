import { Component,OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { LoginInfo } from '../../../core/models/login';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private builder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) { }
  ngOnInit(): void {
    // Initialize the login form with validators for username and password
    this.loginForm = this.builder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  // Handles the login form submission
  onLogin() {
    // Check if the form is valid
    if (this.loginForm.valid) {
      const loginInfo: LoginInfo = {
        username: this.loginForm.value.username,
        password: this.loginForm.value.password
      };

      // Call the login API service
      this.authService.proceedLogin(loginInfo).subscribe({
        next: (item: any) => {
          // Store the token securely (sessionStorage is better than localStorage for session data)
          sessionStorage.setItem('token', item.token);
          localStorage.setItem('token', item.token);
          // Show success alert and navigate to the dashboard
          alert('User logged in successfully');
          this.router.navigate(['/home']);
        },
        error: (err) => {
          // Handle errors and show an alert if login fails
          alert('Login failed: ' + (err.error?.message || 'Unknown error'));
        }
      });

    } else {
      // Trigger form validation errors if the form is invalid
      this.loginForm.markAllAsTouched();
    }
  }

}
