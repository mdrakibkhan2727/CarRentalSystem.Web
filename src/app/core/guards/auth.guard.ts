import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  // Get the current router instance
  const router = inject(Router);

  // Check if the user has a valid token in localStorage or sessionStorage
  const isAuthenticated = !!localStorage.getItem('token') || !!sessionStorage.getItem('token');

  if (isAuthenticated) {
    return true; // Allow navigation if the user is authenticated
  } else {
    // If not authenticated, redirect to login page
    router.navigate(['/login']);
    return false; // Prevent navigation to the requested route
  }
};
