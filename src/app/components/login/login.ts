import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  credentials = { username: '', password: '' };
  
  // Injecting the services we need
  authService = inject(AuthService);
  router = inject(Router);
  
  errorMessage = '';

  onSubmit() {
    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        // Your backend returns a string like: "Login successful. Roles: [ADMIN]"
        // We check that string to see where to route the user
        if (response.includes('ADMIN')) {
          this.router.navigate(['/admin']);
        } else if (response.includes('TEACHER')) {
          this.router.navigate(['/teacher']);
        } else if (response.includes('STUDENT')) {
          this.router.navigate(['/student']);
        } else {
          this.router.navigate(['/login']); // Fallback
        }
      },
      error: (err) => {
        // Display the error message from the backend if login fails
        this.errorMessage = err.error || 'Login failed. Please check your credentials.';
      }
    });
  }
}