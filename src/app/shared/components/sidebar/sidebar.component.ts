import { Component,OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
  isAuthenticated = false;
  constructor(private authService: AuthService) { }

  ngOnInit() {
    // Check if the token exists when the sidebar is initialized
    this.isAuthenticated = !!localStorage.getItem('token') || !!sessionStorage.getItem('token');
  }

  // Logout method that calls the AuthService
  logout() {
    this.authService.logout();
    this.isAuthenticated = false; // Update authentication status after logout
  }
}
