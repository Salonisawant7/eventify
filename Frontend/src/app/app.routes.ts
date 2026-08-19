import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { EventsComponent } from './pages/events/events';
import { EventDetailComponent } from './pages/event-detail/event-detail';
import { AboutComponent } from './pages/about/about';
import { ContactComponent } from './pages/contact/contact';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { AttendeeDashboardComponent } from './pages/attendee-dashboard/attendee-dashboard';
import { OrganizerDashboardComponent } from './pages/organizer-dashboard/organizer-dashboard';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard';
import { NotFoundComponent } from './pages/not-found/not-found';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Eventify – Online Event Management System' },
  { path: 'events', component: EventsComponent, title: 'Events Calendar – Eventify' },
  { path: 'events/:id', component: EventDetailComponent, title: 'Event Details – Eventify' },
  { path: 'about', component: AboutComponent, title: 'About Us – Eventify' },
  { path: 'contact', component: ContactComponent, title: 'Contact Us – Eventify' },
  { path: 'login', component: LoginComponent, title: 'Log In – Eventify' },
  { path: 'register', component: RegisterComponent, title: 'Register Account – Eventify' },
  {
    path: 'dashboard/attendee',
    component: AttendeeDashboardComponent,
    canActivate: [authGuard(['ATTENDEE'])],
    title: 'Attendee Dashboard – Eventify'
  },
  {
    path: 'dashboard/organizer',
    component: OrganizerDashboardComponent,
    canActivate: [authGuard(['ORGANIZER'])],
    title: 'Organizer Dashboard – Eventify'
  },
  {
    path: 'dashboard/admin',
    component: AdminDashboardComponent,
    canActivate: [authGuard(['ADMIN'])],
    title: 'Admin Control Center – Eventify'
  },
  { path: '**', component: NotFoundComponent, title: '404 Page Not Found – Eventify' }
];
