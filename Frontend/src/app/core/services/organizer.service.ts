import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Organizer } from '../models';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class OrganizerService {
  private http = inject(HttpClient);
  private toast = inject(ToastService);

  private readonly API_URL = `${environment.apiUrl}/api/organizers`;

  private mockOrganizers = signal<Organizer[]>([
    {
      organizerId: 10,
      name: 'Sarah Connor',
      email: 'organizer@eventify.com',
      phone: '+1 (555) 234-5678',
      organizationName: 'Global Tech Summits Inc.',
      accountStatus: 'ACTIVE',
      createdAt: '2025-01-15'
    },
    {
      organizerId: 11,
      name: 'Marcus Vance',
      email: 'marcus@creativedesign.org',
      phone: '+1 (555) 876-5432',
      organizationName: 'Creative Design Guild',
      accountStatus: 'ACTIVE',
      createdAt: '2025-02-01'
    },
    {
      organizerId: 12,
      name: 'Amara Okafor',
      email: 'amara@musicfest.global',
      phone: '+1 (555) 666-7777',
      organizationName: 'Global MusicFest LLC',
      accountStatus: 'PENDING',
      createdAt: '2025-05-10'
    }
  ]);

  getOrganizerById(id: number): Observable<Organizer | undefined> {
    return this.http.get<Organizer>(`${this.API_URL}/${id}`).pipe(
      catchError(() => {
        return of(this.mockOrganizers().find(o => o.organizerId === id));
      })
    );
  }

  getAllOrganizers(): Observable<Organizer[]> {
    return this.http.get<Organizer[]>(this.API_URL).pipe(
      catchError(() => of(this.mockOrganizers()))
    );
  }

  updateProfile(id: number, data: Partial<Organizer>): Observable<Organizer> {
    return this.http.put<Organizer>(`${this.API_URL}/${id}`, data).pipe(
      tap(updated => {
        this.mockOrganizers.update(list => list.map(o => o.organizerId === id ? { ...o, ...updated } : o));
        this.toast.success('Organization Updated', 'Organizer profile saved successfully.');
      }),
      catchError(() => {
        this.mockOrganizers.update(list => list.map(o => o.organizerId === id ? { ...o, ...data } : o));
        const updated = this.mockOrganizers().find(o => o.organizerId === id)!;
        this.toast.success('Profile Updated', 'Organizer details saved.');
        return of(updated);
      })
    );
  }

  updateStatus(id: number, status: 'ACTIVE' | 'SUSPENDED' | 'PENDING'): Observable<boolean> {
    this.mockOrganizers.update(list => list.map(o => o.organizerId === id ? { ...o, accountStatus: status } : o));
    this.toast.info('Status Updated', `Organizer status set to ${status}.`);
    return of(true);
  }
}
