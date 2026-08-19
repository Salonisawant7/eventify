import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Registration, Event, Attendee } from '../models';
import { ToastService } from './toast.service';
import { EventService } from './event.service';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private http = inject(HttpClient);
  private toast = inject(ToastService);
  private eventService = inject(EventService);

  private readonly API_URL = `${environment.apiUrl}/api/registrations`;

  private defaultAttendee: Attendee = {
    attendeeId: 101,
    name: 'Alex Rivera',
    email: 'alex.attendee@eventify.com',
    phone: '+1 (555) 987-6543',
    accountStatus: 'ACTIVE',
    createdAt: '2025-01-20'
  };

  private secondAttendee: Attendee = {
    attendeeId: 102,
    name: 'Elena Rostova',
    email: 'elena@techdesign.com',
    phone: '+1 (555) 432-1098',
    accountStatus: 'ACTIVE',
    createdAt: '2025-02-10'
  };

  private mockRegistrations = signal<Registration[]>([
    {
      registrationId: 501,
      event: {
        eventId: 3,
        title: 'Full Stack Java & Spring Boot Masterclass',
        description: 'An intensive hands-on bootcamp covering Spring Boot 3.3 and Angular 21.',
        eventType: 'Workshop',
        location: 'TechHub Auditorium, Austin, TX',
        startDate: '2026-08-20T09:30:00',
        endDate: '2026-08-21T16:30:00',
        capacity: 350,
        price: 99,
        status: 'UPCOMING',
        organizer: { organizerId: 10, name: 'Sarah Connor', email: 'sarah@globaltechsummit.io', phone: '+1 555-0192', organizationName: 'Global Tech Summits', accountStatus: 'ACTIVE', createdAt: '2025-01-01' },
        registeredCount: 290
      },
      attendee: this.defaultAttendee,
      registrationDate: '2026-07-28T14:20:00',
      paymentStatus: 'PAID',
      ticketNumber: 'EVT-1002-C83D'
    },
    {
      registrationId: 502,
      event: {
        eventId: 1,
        title: 'Global AI & Cloud Summit 2026',
        description: 'Join over 2,500 AI engineers and cloud architects.',
        eventType: 'Technology',
        location: 'San Francisco Convention Center, CA',
        startDate: '2026-09-15T09:00:00',
        endDate: '2026-09-17T18:00:00',
        capacity: 2500,
        price: 299,
        status: 'UPCOMING',
        organizer: { organizerId: 10, name: 'Sarah Connor', email: 'sarah@globaltechsummit.io', phone: '+1 555-0192', organizationName: 'Global Tech Summits', accountStatus: 'ACTIVE', createdAt: '2025-01-01' },
        registeredCount: 1840
      },
      attendee: this.defaultAttendee,
      registrationDate: '2026-07-29T10:15:00',
      paymentStatus: 'PAID',
      ticketNumber: 'EVT-8392-A10F'
    },
    {
      registrationId: 503,
      event: {
        eventId: 2,
        title: 'NextGen Product Design & UX Conference',
        description: 'Discover the latest paradigms in AI-assisted UI design.',
        eventType: 'Design',
        location: 'Metropolitan Pavilion, New York, NY',
        startDate: '2026-10-02T10:00:00',
        endDate: '2026-10-03T17:00:00',
        capacity: 800,
        price: 180,
        status: 'UPCOMING',
        organizer: { organizerId: 11, name: 'Marcus Vance', email: 'marcus@creativedesign.org', phone: '+1 555-0193', organizationName: 'Creative Design Org', accountStatus: 'ACTIVE', createdAt: '2025-01-02' },
        registeredCount: 620
      },
      attendee: this.secondAttendee,
      registrationDate: '2026-07-29T16:45:00',
      paymentStatus: 'PAID',
      ticketNumber: 'EVT-4912-B92E'
    }
  ]);

  registerForEvent(event: Event, attendee: Attendee): Observable<Registration> {
    const payload = {
      eventId: event.eventId,
      attendeeId: attendee.attendeeId
    };

    return this.http.post<Registration>(this.API_URL, payload).pipe(
      tap(reg => {
        this.mockRegistrations.update(list => [reg, ...list]);
        this.eventService.incrementRegistrationCount(event.eventId);
        this.toast.success('Registration Confirmed!', `Ticket #${reg.ticketNumber} generated for ${event.title}`);
      }),
      catchError(() => {
        const ticketNumber = 'EVT-' + Math.floor(100000 + Math.random() * 900000);
        const newReg: Registration = {
          registrationId: Date.now(),
          event,
          attendee,
          registrationDate: new Date().toISOString(),
          paymentStatus: event.price > 0 ? 'PAID' : 'PAID',
          ticketNumber
        };

        this.mockRegistrations.update(list => [newReg, ...list]);
        this.eventService.incrementRegistrationCount(event.eventId);
        this.toast.success('Registration Successful!', `Ticket #${ticketNumber} has been generated!`);
        return of(newReg);
      })
    );
  }

  cancelRegistration(registrationId: number): Observable<boolean> {
    return this.http.delete<void>(`${this.API_URL}/${registrationId}`).pipe(
      map(() => true),
      tap(() => {
        const target = this.mockRegistrations().find(r => r.registrationId === registrationId);
        if (target) {
          this.eventService.decrementRegistrationCount(target.event.eventId);
        }
        this.mockRegistrations.update(list => list.filter(r => r.registrationId !== registrationId));
        this.toast.info('Registration Cancelled', 'Your ticket registration was cancelled.');
      }),
      catchError(() => {
        const target = this.mockRegistrations().find(r => r.registrationId === registrationId);
        if (target) {
          this.eventService.decrementRegistrationCount(target.event.eventId);
        }
        this.mockRegistrations.update(list => list.filter(r => r.registrationId !== registrationId));
        this.toast.info('Registration Cancelled', 'Ticket registration cancelled.');
        return of(true);
      })
    );
  }

  getRegistrationsByAttendee(attendeeId: number): Observable<Registration[]> {
    return this.http.get<Registration[]>(`${this.API_URL}/attendee/${attendeeId}`).pipe(
      catchError(() => {
        return of(this.mockRegistrations().filter(r => r.attendee.attendeeId === attendeeId));
      })
    );
  }

  getRegistrationsByEvent(eventId: number): Observable<Registration[]> {
    return this.http.get<Registration[]>(`${this.API_URL}/event/${eventId}`).pipe(
      catchError(() => {
        return of(this.mockRegistrations().filter(r => r.event.eventId === eventId));
      })
    );
  }

  getAllRegistrations(): Observable<Registration[]> {
    return of(this.mockRegistrations());
  }
}
