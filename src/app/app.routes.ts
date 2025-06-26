import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { RentalRegistrationComponent } from './features/rental-registration/rental-registration.component';
import { RentalListComponent } from './features/rental-list/rental-list.component';
import { StatisticsComponent } from './features/statistics/statistics.component';
import { ScheduledServiceComponent } from './features/scheduled-service/scheduled-service.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {path: '',redirectTo: 'login',pathMatch: 'full'
  },
  { path: 'login', component: LoginComponent, title: 'login' },
  { path: 'register', component: RegisterComponent, title: 'register' },
  { path: 'home',component: HomeComponent, title: 'Home', canActivate: [authGuard] },
  { path: 'register-rental',component: RentalRegistrationComponent, title: 'Register Rental', canActivate: [authGuard] },
  { path: 'manage-rentals',component: RentalListComponent,title: 'Manage Rentals', canActivate: [authGuard]  },
  { path: 'statistics',component: StatisticsComponent,title: 'Statistics', canActivate: [authGuard] },
  { path: 'scheduled-service',component: ScheduledServiceComponent,title: 'Scheduled Service', canActivate: [authGuard] },
  { path: '**', component: NotFoundComponent, title: 'Page Not Found' }

];
