import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Feedback, Event, Attendee } from '../models';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private http = inject(HttpClient);
  private toast = inject(ToastService);

  private readonly API_URL = `${environment.apiUrl}/api/feedbacks`;

  private mockFeedbacks = signal<Feedback[]>([
    {
      feedbackId: 1,
      event: {
        eventId: 1,
        title: 'Global AI & Cloud Summit 2026',
        description: '',
        eventType: 'Technology',
        location: 'San Francisco, CA',
        startDate: '2026-09-15T09:00:00',
        endDate: '2026-09-17T18:00:00',
        capacity: 2500,
        price: 299,
        status: 'UPCOMING',
        organizer: {
          organizerId: 10,
          name: 'Sarah Connor',
          email: 'sarah@globaltechsummit.io',
          phone: '',
          organizationName: 'Global Tech Summits',
          accountStatus: 'ACTIVE',
          createdAt: '2025-01-01'
        }
      },
      attendee: {
        attendeeId: 101,
        name: 'Elena Rostova',
        email: 'elena@techlabs.com',
        phone: '+1 555-111-2222',
        accountStatus: 'ACTIVE',
        createdAt: '2025-03-10'
      },
      rating: 5,
      reviewText: 'Phenomenal keynotes! The deep-dive hands-on workshops on multi-agent AI pipelines were worth every penny.',
      submittedAt: '2026-06-12T14:30:00'
    },
    {
      feedbackId: 2,
      event: {
        eventId: 1,
        title: 'Global AI & Cloud Summit 2026',
        description: '',
        eventType: 'Technology',
        location: 'San Francisco, CA',
        startDate: '2026-09-15T09:00:00',
        endDate: '2026-09-17T18:00:00',
        capacity: 2500,
        price: 299,
        status: 'UPCOMING',
        organizer: {
          organizerId: 10,
          name: 'Sarah Connor',
          email: 'sarah@globaltechsummit.io',
          phone: '',
          organizationName: 'Global Tech Summits',
          accountStatus: 'ACTIVE',
          createdAt: '2025-01-01'
        }
      },
      attendee: {
        attendeeId: 102,
        name: 'David Chen',
        email: 'david.c@devnet.org',
        phone: '+1 555-333-4444',
        accountStatus: 'ACTIVE',
        createdAt: '2025-04-01'
      },
      rating: 4,
      reviewText: 'Great organization and smooth badge check-ins. Excited for next year!',
      submittedAt: '2026-06-15T18:00:00'
    }
  ]);

  submitFeedback(event: Event, attendee: Attendee, rating: number, reviewText: string): Observable<Feedback> {
    const payload = {
      eventId: event.eventId,
      attendeeId: attendee.attendeeId,
      rating,
      reviewText
    };

    return this.http.post<Feedback>(this.API_URL, payload).pipe(
      tap(newFb => {
        this.mockFeedbacks.update(list => [newFb, ...list]);
        this.toast.success('Thank You!', 'Your feedback has been submitted successfully.');
      }),
      catchError(() => {
        const simulated: Feedback = {
          feedbackId: Date.now(),
          event,
          attendee,
          rating,
          reviewText,
          submittedAt: new Date().toISOString()
        };
        this.mockFeedbacks.update(list => [simulated, ...list]);
        this.toast.success('Feedback Received', 'Thank you for rating this event!');
        return of(simulated);
      })
    );
  }

  getEventFeedbacks(eventId: number): Observable<Feedback[]> {
    return this.http.get<Feedback[]>(`${this.API_URL}/event/${eventId}`).pipe(
      catchError(() => {
        return of(this.mockFeedbacks().filter(f => f.event.eventId === eventId));
      })
    );
  }

  getAllFeedbacks(): Observable<Feedback[]> {
    return of(this.mockFeedbacks());
  }
}
