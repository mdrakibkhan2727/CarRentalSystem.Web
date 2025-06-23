import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // Import RouterModule for routerLink

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div style="text-align: center; margin-top: 50px;">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <a routerLink="/home" style="color: #007bff; text-decoration: none; font-weight: bold;">Go to Home Page</a>
    </div>
  `,
  styles: [`
    h1 { color: #dc3545; }
  `]
})
export class NotFoundComponent { }
