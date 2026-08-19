import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Notification, UserType } from '../models';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private http = inject(HttpClient);
  private toast = inject(ToastService);

  private readonly API_URL = `${environment.apiUrl}/api/notifications`;

  private mockNotifications = signal<Notification[]>([
    {
      notificationId: 1,
      userId: 101,
      userType: 'ATTENDEE',
      message: 'Your registration for Global AI & Cloud Summit 2026 is confirmed! Ticket #EVT-839210.',
      sentAt: '2026-07-28T10:00:00',
      status: 'UNREAD'
    },
    {
      notificationId: 2,
      userId: 101,
      userType: 'ATTENDEE',
      message: 'Reminder: Spring Boot & Angular Masterclass starts in 3 days. Check your schedule!',
      sentAt: '2026-07-25T14:30:00',
      status: 'READ'
    },
    {
      notificationId: 3,
      userId: 10,
      userType: 'ORGANIZER',
      message: 'Milestone reached: Your event "Global AI Summit" reached 70% capacity!',
      sentAt: '2026-07-27T09:15:00',
      status: 'UNREAD'
    },
    {
      notificationId: 4,
      userId: 1,
      userType: 'ADMIN',
      message: 'System Security Audit completed successfully. 0 critical vulnerabilities found.',
      sentAt: '2026-07-29T08:00:00',
      status: 'UNREAD'
    }
  ]);

  getUserNotifications(userId: number, userType: UserType): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.API_URL}/user/${userId}?type=${userType}`).pipe(
      catchError(() => {
        const filtered = this.mockNotifications().filter(n => n.userType === userType);
        return of(filtered);
      })
    );
  }

  markAsRead(notificationId: number): Observable<boolean> {
    return this.http.put<void>(`${this.API_URL}/${notificationId}/read`, {}).pipe(
      map(() => true),
      tap(() => {
        this.mockNotifications.update(list => list.map(n => n.notificationId === notificationId ? { ...n, status: 'READ' } : n));
      }),
      catchError(() => {
        this.mockNotifications.update(list => list.map(n => n.notificationId === notificationId ? { ...n, status: 'READ' } : n));
        return of(true);
      })
    );
  }

  markAllAsRead(): Observable<boolean> {
    this.mockNotifications.update(list => list.map(n => ({ ...n, status: 'READ' as const })));
    this.toast.info('Notifications Updated', 'All notifications marked as read.');
    return of(true);
  }

  addNotification(userId: number, userType: UserType, message: string): void {
    const newNotif: Notification = {
      notificationId: Date.now(),
      userId,
      userType,
      message,
      sentAt: new Date().toISOString(),
      status: 'UNREAD'
    };
    this.mockNotifications.update(list => [newNotif, ...list]);
  }
}
