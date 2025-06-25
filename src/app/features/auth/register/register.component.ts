import { Component,OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterInfo } from '../../../core/models/register';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;

  constructor(
    private builder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    // Initialize the login form with validators for username and password
    this.registerForm = this.builder.group({
      username: ['', Validators.required],
      emailAddress: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onRegister() {
    // Check if the form is valid
    if (this.registerForm.valid) {
      const registerInfo: RegisterInfo = {
        username: this.registerForm.value.username,
        emailAddress: this.registerForm.value.emailAddress,
        password: this.registerForm.value.password
      };

      // Call the login API service
      this.authService.proceedRegister(registerInfo).subscribe({
        next: (item: any) => {
          alert('User Register successfully');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          alert('Register failed: ' + (err.error?.message || 'Unknown error'));
        }
      });

    } else {
      // Trigger form validation errors if the form is invalid
      this.registerForm.markAllAsTouched();
    }
  }
}
