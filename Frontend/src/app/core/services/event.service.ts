import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Event, Organizer } from '../models';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private http = inject(HttpClient);
  private toast = inject(ToastService);

  private readonly API_URL = `${environment.apiUrl}/api/events`;

  // Default Organizer for initial mock data
  private defaultOrganizer: Organizer = {
    organizerId: 10,
    name: 'Sarah Connor',
    email: 'sarah@globaltechsummit.io',
    phone: '+1 (555) 234-5678',
    organizationName: 'Global Tech Summits Inc.',
    accountStatus: 'ACTIVE',
    createdAt: '2025-01-15'
  };

  private secondOrganizer: Organizer = {
    organizerId: 11,
    name: 'Marcus Vance',
    email: 'marcus@creativedesign.org',
    phone: '+1 (555) 876-5432',
    organizationName: 'Creative Design Guild',
    accountStatus: 'ACTIVE',
    createdAt: '2025-02-01'
  };

  // Preloaded mock events list
  private mockEvents = signal<Event[]>([
    {
      eventId: 1,
      title: 'Global AI & Cloud Summit 2026',
      description: 'Join over 2,500 AI engineers, cloud architects, and tech founders for 3 days of inspiring keynotes, deep-dive workshops, and networking.',
      eventType: 'Technology',
      location: 'San Francisco Convention Center, CA',
      startDate: '2026-09-15T09:00:00',
      endDate: '2026-09-17T18:00:00',
      capacity: 2500,
      price: 299,
      status: 'UPCOMING',
      organizer: this.defaultOrganizer,
      registeredCount: 1840,
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'
    },
    {
      eventId: 2,
      title: 'NextGen Product Design & UX Conference',
      description: 'Discover the latest paradigms in AI-assisted UI design, spatial computing interfaces, design systems, and user research methodologies.',
      eventType: 'Design',
      location: 'Metropolitan Pavilion, New York, NY',
      startDate: '2026-10-02T10:00:00',
      endDate: '2026-10-03T17:00:00',
      capacity: 800,
      price: 180,
      status: 'UPCOMING',
      organizer: this.secondOrganizer,
      registeredCount: 620,
      imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80'
    },
    {
      eventId: 3,
      title: 'Full Stack Java & Spring Boot Masterclass',
      description: 'An intensive hands-on bootcamp covering Spring Boot 3.3, Microservices architecture, Spring Security JWT, Docker, and Angular 21 frontend integration.',
      eventType: 'Workshop',
      location: 'TechHub Auditorium, Austin, TX',
      startDate: '2026-08-20T09:30:00',
      endDate: '2026-08-21T16:30:00',
      capacity: 350,
      price: 99,
      status: 'UPCOMING',
      organizer: this.defaultOrganizer,
      registeredCount: 290,
      imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80'
    },
    {
      eventId: 4,
      title: 'Venture Capital & Startup Founder Expo',
      description: 'Connect with top tier seed & Series A investors, pitch live on stage, and explore strategic partnerships with high-growth startups.',
      eventType: 'Business',
      location: 'Innovation Hall, Boston, MA',
      startDate: '2026-11-12T08:30:00',
      endDate: '2026-11-12T19:00:00',
      capacity: 1200,
      price: 150,
      status: 'UPCOMING',
      organizer: this.secondOrganizer,
      registeredCount: 950,
      imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80'
    },
    {
      eventId: 5,
      title: 'International Music & Digital Arts Festival',
      description: 'An immersive weekend of electronic music performances, generative AI visual art installations, interactive light shows, and food trucks.',
      eventType: 'Entertainment',
      location: 'Waterfront Park, Seattle, WA',
      startDate: '2026-08-28T16:00:00',
      endDate: '2026-08-30T23:00:00',
      capacity: 5000,
      price: 75,
      status: 'UPCOMING',
      organizer: this.secondOrganizer,
      registeredCount: 3800,
      imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80'
    },
    {
      eventId: 6,
      title: 'Cybersecurity & Ethical Hacking Symposium',
      description: 'Learn zero-day defense strategies, cloud security architecture, threat intelligence, and red teaming practices from chief security officers.',
      eventType: 'Technology',
      location: 'Civic Center, Chicago, IL',
      startDate: '2026-12-05T09:00:00',
      endDate: '2026-12-06T17:00:00',
      capacity: 1000,
      price: 220,
      status: 'UPCOMING',
      organizer: this.defaultOrganizer,
      registeredCount: 430,
      imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80'
    }
  ]);

  eventsList = this.mockEvents.asReadonly();

  // getAllEvents(): Observable<Event[]> {
  //   return this.http.get<Event[]>(this.API_URL).pipe(
  //     tap(events => {
  //       if (events && events.length > 0) {
  //         this.mockEvents.set(events);
  //       }
  //     }),
  //     catchError(() => {
  //       return of(this.mockEvents());
  //     })
  //   );
  // }

getAllEvents(): Observable<Event[]> {
  return this.http.get<Event[]>(this.API_URL).pipe(
    tap(events => {
      console.log("Backend Events:", events);
      this.mockEvents.set(events);
    }),
    catchError(error => {
      console.error("API Error:", error);
      return of([]);
    })
  );
}


  getEventById(id: number): Observable<Event | undefined> {
    return this.http.get<Event>(`${this.API_URL}/${id}`).pipe(
      catchError(() => {
        const found = this.mockEvents().find(e => e.eventId === id);
        return of(found);
      })
    );
  }

  createEvent(eventData: Omit<Event, 'eventId' | 'registeredCount'>): Observable<Event> {
    return this.http.post<Event>(this.API_URL, eventData).pipe(
      tap(newEvent => {
        this.mockEvents.update(list => [newEvent, ...list]);
        this.toast.success('Event Published', `"${newEvent.title}" has been created successfully.`);
      }),
      catchError(() => {
        const simulatedEvent: Event = {
          ...eventData,
          eventId: Date.now(),
          registeredCount: 0,
          imageUrl: eventData.imageUrl || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80'
        };
        this.mockEvents.update(list => [simulatedEvent, ...list]);
        this.toast.success('Event Created', `"${simulatedEvent.title}" published successfully!`);
        return of(simulatedEvent);
      })
    );
  }

  updateEvent(id: number, eventData: Partial<Event>): Observable<Event> {
    return this.http.put<Event>(`${this.API_URL}/${id}`, eventData).pipe(
      tap(updated => {
        this.mockEvents.update(list => list.map(e => e.eventId === id ? { ...e, ...updated } : e));
        this.toast.success('Event Updated', 'Changes saved successfully.');
      }),
      catchError(() => {
        this.mockEvents.update(list => list.map(e => {
          if (e.eventId === id) {
            return { ...e, ...eventData };
          }
          return e;
        }));
        const updated = this.mockEvents().find(e => e.eventId === id)!;
        this.toast.success('Event Updated', 'Changes saved successfully (local state).');
        return of(updated);
      })
    );
  }

  deleteEvent(id: number): Observable<boolean> {
    return this.http.delete<void>(`${this.API_URL}/${id}`).pipe(
      map(() => true),
      tap(() => {
        this.mockEvents.update(list => list.filter(e => e.eventId !== id));
        this.toast.info('Event Deleted', 'The event was removed from Eventify.');
      }),
      catchError(() => {
        this.mockEvents.update(list => list.filter(e => e.eventId !== id));
        this.toast.info('Event Removed', 'Event deleted from local list.');
        return of(true);
      })
    );
  }

  searchEvents(query: string, type?: string, maxPrice?: number): Observable<Event[]> {
    return of(this.mockEvents()).pipe(
      map(events => {
        return events.filter(event => {
          const matchesQuery = !query || 
            event.title.toLowerCase().includes(query.toLowerCase()) || 
            event.description.toLowerCase().includes(query.toLowerCase()) ||
            event.location.toLowerCase().includes(query.toLowerCase());

          const matchesType = !type || type === 'ALL' || event.eventType.toLowerCase() === type.toLowerCase();
          const matchesPrice = maxPrice === undefined || maxPrice === null || event.price <= maxPrice;

          return matchesQuery && matchesType && matchesPrice;
        });
      })
    );
  }

  incrementRegistrationCount(eventId: number): void {
    this.mockEvents.update(list => list.map(e => {
      if (e.eventId === eventId) {
        return { ...e, registeredCount: (e.registeredCount || 0) + 1 };
      }
      return e;
    }));
  }

  decrementRegistrationCount(eventId: number): void {
    this.mockEvents.update(list => list.map(e => {
      if (e.eventId === eventId) {
        return { ...e, registeredCount: Math.max(0, (e.registeredCount || 1) - 1) };
      }
      return e;
    }));
  }
}
