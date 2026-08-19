import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { UserSession, UserType } from '../models';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private toast = inject(ToastService);

  private readonly STORAGE_KEY = 'eventify_user_session';

  // Current active user session signal
  currentUser = signal<UserSession | null>(this.loadStoredUser());

  constructor() {
    // Default to Guest View unless user saved in localStorage
  }

  private loadStoredUser(): UserSession | null {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        try {
          return JSON.parse(raw);
        } catch {
          return null;
        }
      }
    }
    return null;
  }

  private setCurrentUser(user: UserSession | null) {
    this.currentUser.set(user);
    if (typeof window !== 'undefined' && window.localStorage) {
      if (user) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(this.STORAGE_KEY);
      }
    }
  }

  login(credentials: { email: string; password: string; role?: UserType }): Observable<UserSession> {
    const authHeader = 'Basic ' + btoa(`${credentials.email}:${credentials.password}`);
    
    return this.http.post<UserSession>(`${environment.apiUrl}/api/auth/login`, credentials, {
      headers: { Authorization: authHeader }
    }).pipe(
      tap(user => {
        const session: UserSession = { ...user, token: authHeader };
        this.setCurrentUser(session);
        this.toast.success('Welcome Back!', `Logged in successfully as ${user.name}`);
      }),
      catchError(() => {
        // Fallback for demo preview / offline backend
        let simulatedRole: UserType = credentials.role || 'ATTENDEE';
        if (credentials.email.includes('admin')) simulatedRole = 'ADMIN';
        else if (credentials.email.includes('organizer')) simulatedRole = 'ORGANIZER';

        const nameFromEmail = credentials.email.split('@')[0];
        const formattedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1).replace('.', ' ');

        const simulatedUser: UserSession = {
          id: Math.floor(Math.random() * 1000) + 1,
          name: formattedName || 'Eventify User',
          email: credentials.email,
          role: simulatedRole,
          accountStatus: 'ACTIVE',
          organizationName: simulatedRole === 'ORGANIZER' ? 'Apex Events & Tech Media' : undefined,
          token: authHeader
        };

        this.setCurrentUser(simulatedUser);
        this.toast.success('Logged In (Demo Mode)', `Authenticated as ${simulatedUser.name} (${simulatedRole})`);
        return of(simulatedUser);
      })
    );
  }

  register(userData: {
    name: string;
    email: string;
    phone: string;
    password: string;
    userType: UserType;
    organizationName?: string;
  }): Observable<UserSession> {
    return this.http.post<UserSession>(`${environment.apiUrl}/api/auth/register`, userData).pipe(
      tap(user => {
        const authHeader = 'Basic ' + btoa(`${userData.email}:${userData.password}`);
        const session: UserSession = { ...user, token: authHeader };
        this.setCurrentUser(session);
        this.toast.success('Registration Complete', 'Your account has been created successfully!');
      }),
      catchError(() => {
        const authHeader = 'Basic ' + btoa(`${userData.email}:${userData.password}`);
        const simulatedUser: UserSession = {
          id: Math.floor(Math.random() * 900) + 100,
          name: userData.name,
          email: userData.email,
          role: userData.userType,
          accountStatus: 'ACTIVE',
          organizationName: userData.organizationName,
          token: authHeader
        };
        this.setCurrentUser(simulatedUser);
        this.toast.success('Account Created (Demo)', `Welcome to Eventify, ${userData.name}!`);
        return of(simulatedUser);
      })
    );
  }

  logout(): void {
    this.setCurrentUser(null);
    this.toast.info('Logged Out', 'You have been signed out of Eventify.');
  }

  switchRole(role: UserType): void {
    const current = this.currentUser();
    const name = role === 'ADMIN' ? 'System Administrator' : (role === 'ORGANIZER' ? 'TechCorp Events Org' : 'Alex Johnson');
    const email = role === 'ADMIN' ? 'admin@eventify.com' : (role === 'ORGANIZER' ? 'organizer@eventify.com' : 'alex.attendee@eventify.com');
    const authHeader = 'Basic ' + btoa(`${email}:password123`);

    const updated: UserSession = {
      id: current ? current.id : 101,
      name,
      email: current ? current.email : email,
      role,
      accountStatus: 'ACTIVE',
      organizationName: role === 'ORGANIZER' ? 'TechCorp Events Org' : undefined,
      token: authHeader
    };
    this.setCurrentUser(updated);
    this.toast.info('Role Switched', `Active workspace set to ${role}`);
  }

  isLoggedIn(): boolean {
    return !!this.currentUser();
  }

  getUserRole(): UserType | null {
    return this.currentUser()?.role || null;
  }

  getAuthToken(): string | null {
    return this.currentUser()?.token || null;
  }
}
