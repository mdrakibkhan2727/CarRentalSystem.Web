import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { RentalRegistrationComponent } from './features/rental-registration/rental-registration.component';
import { RentalListComponent } from './features/rental-list/rental-list.component';
import { StatisticsComponent } from './features/statistics/statistics.component';
import { ScheduledServiceComponent } from './features/scheduled-service/scheduled-service.component';
import { NotFoundComponent } from './features/not-found/not-found.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',component: HomeComponent, title: 'Home'
  },
  {
    path: 'register-rental',component: RentalRegistrationComponent, title: 'Register Rental'
  },
  {
    path: 'manage-rentals',component: RentalListComponent,title: 'Manage Rentals'
  },
  {
    path: 'statistics',component: StatisticsComponent,title: 'Statistics'
  },
  {
    path: 'scheduled-service',component: ScheduledServiceComponent,title: 'Scheduled Service',
  },
  { path: '**', component: NotFoundComponent, title: 'Page Not Found' }

];
