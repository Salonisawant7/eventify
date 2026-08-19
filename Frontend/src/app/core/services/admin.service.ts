import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { PlatformStats } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private http = inject(HttpClient);

  private readonly API_URL = `${environment.apiUrl}/api/admin`;

  getPlatformStats(): Observable<PlatformStats> {
    return this.http.get<PlatformStats>(`${this.API_URL}/stats`).pipe(
      catchError(() => {
        const stats: PlatformStats = {
          totalUsers: 1420,
          totalOrganizers: 86,
          totalEvents: 34,
          totalRegistrations: 4130,
          totalRevenue: 284500,
          activeEvents: 18
        };
        return of(stats);
      })
    );
  }

  getReports(): Observable<{ month: string; revenue: number; registrations: number }[]> {
    return of([
      { month: 'Jan', revenue: 18500, registrations: 310 },
      { month: 'Feb', revenue: 24200, registrations: 420 },
      { month: 'Mar', revenue: 31000, registrations: 540 },
      { month: 'Apr', revenue: 28900, registrations: 490 },
      { month: 'May', revenue: 42000, registrations: 680 },
      { month: 'Jun', revenue: 56000, registrations: 890 },
      { month: 'Jul', revenue: 83900, registrations: 1220 }
    ]);
  }
}
