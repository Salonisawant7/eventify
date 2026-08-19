import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Attendee } from '../models';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class AttendeeService {
  private http = inject(HttpClient);
  private toast = inject(ToastService);

  private readonly API_URL = `${environment.apiUrl}/api/attendees`;

  private mockAttendees = signal<Attendee[]>([
    {
      attendeeId: 101,
      name: 'Alex Johnson',
      email: 'alex.attendee@eventify.com',
      phone: '+1 (555) 987-6543',
      accountStatus: 'ACTIVE',
      createdAt: '2025-03-01'
    },
    {
      attendeeId: 102,
      name: 'Elena Rostova',
      email: 'elena@techlabs.com',
      phone: '+1 (555) 111-2222',
      accountStatus: 'ACTIVE',
      createdAt: '2025-03-10'
    },
    {
      attendeeId: 103,
      name: 'David Chen',
      email: 'david.c@devnet.org',
      phone: '+1 (555) 333-4444',
      accountStatus: 'ACTIVE',
      createdAt: '2025-04-01'
    },
    {
      attendeeId: 104,
      name: 'Sophia Martinez',
      email: 'sophia.m@cloudcorp.io',
      phone: '+1 (555) 444-5555',
      accountStatus: 'SUSPENDED',
      createdAt: '2025-04-12'
    }
  ]);

  getAttendeeById(id: number): Observable<Attendee | undefined> {
    return this.http.get<Attendee>(`${this.API_URL}/${id}`).pipe(
      catchError(() => {
        return of(this.mockAttendees().find(a => a.attendeeId === id));
      })
    );
  }

  updateProfile(id: number, data: Partial<Attendee>): Observable<Attendee> {
    return this.http.put<Attendee>(`${this.API_URL}/${id}`, data).pipe(
      tap(updated => {
        this.mockAttendees.update(list => list.map(a => a.attendeeId === id ? { ...a, ...updated } : a));
        this.toast.success('Profile Saved', 'Your attendee profile details have been updated.');
      }),
      catchError(() => {
        this.mockAttendees.update(list => list.map(a => a.attendeeId === id ? { ...a, ...data } : a));
        const updated = this.mockAttendees().find(a => a.attendeeId === id)!;
        this.toast.success('Profile Updated', 'Profile updated in local storage.');
        return of(updated);
      })
    );
  }

  getAllAttendees(): Observable<Attendee[]> {
    return this.http.get<Attendee[]>(this.API_URL).pipe(
      catchError(() => of(this.mockAttendees()))
    );
  }

  updateStatus(id: number, status: 'ACTIVE' | 'SUSPENDED'): Observable<boolean> {
    this.mockAttendees.update(list => list.map(a => a.attendeeId === id ? { ...a, accountStatus: status } : a));
    this.toast.info('Status Changed', `Attendee account status set to ${status}.`);
    return of(true);
  }
}
