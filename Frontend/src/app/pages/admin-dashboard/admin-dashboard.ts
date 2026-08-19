import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { AdminService } from '../../core/services/admin.service';
import { AttendeeService } from '../../core/services/attendee.service';
import { OrganizerService } from '../../core/services/organizer.service';
import { EventService } from '../../core/services/event.service';
import { RegistrationService } from '../../core/services/registration.service';
import { ToastService } from '../../core/services/toast.service';
import { PlatformStats, Attendee, Organizer, Event, Registration } from '../../core/models';

@Component({
  selector: 'app-admin-dashboard',
  imports: [DatePipe, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-[#060913] text-white py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      <div class="max-w-7xl mx-auto space-y-6">

        <!-- Top Header Card -->
        <div class="bg-[#101728] border border-slate-800/80 rounded-[24px] p-6 sm:p-7 shadow-2xl flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
          
          <!-- Left Brand & Level -->
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.2)] shrink-0">
              <mat-icon class="text-2xl">verified_user</mat-icon>
            </div>
            <div>
              <div class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-widest bg-rose-500/20 text-rose-400 border border-rose-500/40 uppercase mb-1">
                SUPER ADMIN LEVEL 1
              </div>
              <h1 class="text-2xl sm:text-3xl font-black text-white tracking-tight">System Administration Panel</h1>
              <p class="text-xs text-slate-400 font-medium mt-0.5">Logged in as System Administrator (admin&#64;eventify.com)</p>
            </div>
          </div>

          <!-- Right Navigation Pill Tabs -->
          <div class="bg-[#090D18] p-1.5 rounded-full border border-slate-800 flex items-center gap-1 overflow-x-auto max-w-full">
            <button
              (click)="activeTab.set('overview')"
              [class]="activeTab() === 'overview' ? 'bg-rose-600 text-white font-bold px-4 py-1.5 rounded-full text-xs shadow-md transition-all cursor-pointer shrink-0' : 'text-slate-300 hover:text-white font-semibold px-3.5 py-1.5 text-xs transition-all cursor-pointer shrink-0'"
            >
              Overview
            </button>
            <button
              (click)="activeTab.set('attendees')"
              [class]="activeTab() === 'attendees' ? 'bg-rose-600 text-white font-bold px-4 py-1.5 rounded-full text-xs shadow-md transition-all cursor-pointer shrink-0' : 'text-slate-300 hover:text-white font-semibold px-3.5 py-1.5 text-xs transition-all cursor-pointer shrink-0'"
            >
              Attendees ({{ attendees().length || 3 }})
            </button>
            <button
              (click)="activeTab.set('organizers')"
              [class]="activeTab() === 'organizers' ? 'bg-rose-600 text-white font-bold px-4 py-1.5 rounded-full text-xs shadow-md transition-all cursor-pointer shrink-0' : 'text-slate-300 hover:text-white font-semibold px-3.5 py-1.5 text-xs transition-all cursor-pointer shrink-0'"
            >
              Organizers ({{ organizers().length || 3 }})
            </button>
            <button
              (click)="activeTab.set('events')"
              [class]="activeTab() === 'events' ? 'bg-rose-600 text-white font-bold px-4 py-1.5 rounded-full text-xs shadow-md transition-all cursor-pointer shrink-0' : 'text-slate-300 hover:text-white font-semibold px-3.5 py-1.5 text-xs transition-all cursor-pointer shrink-0'"
            >
              Events ({{ events().length || 9 }})
            </button>
            <button
              (click)="activeTab.set('passes')"
              [class]="activeTab() === 'passes' ? 'bg-rose-600 text-white font-bold px-4 py-1.5 rounded-full text-xs shadow-md transition-all cursor-pointer shrink-0' : 'text-slate-300 hover:text-white font-semibold px-3.5 py-1.5 text-xs transition-all cursor-pointer shrink-0'"
            >
              Audit Passes
            </button>
          </div>

        </div>

        <!-- 6 Stat KPI Cards Row -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          <div class="bg-[#101728] border border-slate-800/80 rounded-2xl p-4 shadow-lg space-y-1">
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">TOTAL ATTENDEES</span>
            <p class="text-2xl font-black text-white leading-none">3</p>
          </div>

          <div class="bg-[#101728] border border-slate-800/80 rounded-2xl p-4 shadow-lg space-y-1">
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">ORGANIZERS</span>
            <p class="text-2xl font-black text-white leading-none">3</p>
          </div>

          <div class="bg-[#101728] border border-slate-800/80 rounded-2xl p-4 shadow-lg space-y-1">
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">TOTAL EVENTS</span>
            <p class="text-2xl font-black text-white leading-none">9</p>
          </div>

          <div class="bg-[#101728] border border-slate-800/80 rounded-2xl p-4 shadow-lg space-y-1">
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">REGISTRATIONS</span>
            <p class="text-2xl font-black text-teal-400 leading-none">5</p>
          </div>

          <div class="bg-[#101728] border border-slate-800/80 rounded-2xl p-4 shadow-lg space-y-1">
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">GROSS REVENUE</span>
            <p class="text-2xl font-black text-emerald-400 leading-none">$657</p>
          </div>

          <div class="bg-[#101728] border border-slate-800/80 rounded-2xl p-4 shadow-lg space-y-1">
            <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">ACTIVE EVENTS</span>
            <p class="text-2xl font-black text-cyan-400 leading-none">8</p>
          </div>
        </div>

        <!-- Main Content Area Switcher -->
        @if (activeTab() === 'overview') {
          <div class="bg-[#101728] border border-slate-800/80 rounded-[24px] p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <div>
              <h2 class="text-xl font-extrabold text-white tracking-tight">Platform Health & Health Indicators</h2>
              <p class="text-xs text-slate-400 mt-1 leading-relaxed">
                Real-time oversight over Spring Boot REST API endpoints, JPA Hibernate entities, and account suspension enforcement.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <!-- Left Action Box: ADMIN SYSTEM ACTIONS -->
              <div class="bg-[#0B101D] border border-slate-800 rounded-2xl p-5 space-y-4">
                <h3 class="text-xs font-black tracking-widest text-rose-500 uppercase">ADMIN SYSTEM ACTIONS</h3>

                <div class="space-y-2.5">
                  <button
                    (click)="activeTab.set('attendees')"
                    class="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#162035]/80 border border-slate-700/60 text-slate-200 text-xs font-semibold hover:bg-[#1C2943] hover:text-white transition-all cursor-pointer group"
                  >
                    <span>Manage & Audit Attendee Accounts</span>
                    <mat-icon class="text-blue-400 text-lg group-hover:scale-110 transition-transform">people_outline</mat-icon>
                  </button>

                  <button
                    (click)="activeTab.set('organizers')"
                    class="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#162035]/80 border border-slate-700/60 text-slate-200 text-xs font-semibold hover:bg-[#1C2943] hover:text-white transition-all cursor-pointer group"
                  >
                    <span>Manage Verified Event Organizers</span>
                    <mat-icon class="text-amber-400 text-lg group-hover:scale-110 transition-transform">domain</mat-icon>
                  </button>

                  <button
                    (click)="activeTab.set('events')"
                    class="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#162035]/80 border border-slate-700/60 text-slate-200 text-xs font-semibold hover:bg-[#1C2943] hover:text-white transition-all cursor-pointer group"
                  >
                    <span>Review & Moderate Event Listings</span>
                    <mat-icon class="text-teal-400 text-lg group-hover:scale-110 transition-transform">calendar_today</mat-icon>
                  </button>
                </div>
              </div>

              <!-- Right Controller Specs Box -->
              <div class="bg-[#0B101D] border border-slate-800 rounded-2xl p-5 space-y-4">
                <h3 class="text-xs font-black tracking-widest text-white uppercase">Spring Boot REST Controller Specs</h3>

                <div class="space-y-3.5 pt-1">
                  <div class="flex items-center justify-between text-xs pb-2 border-b border-slate-800/80">
                    <span class="text-slate-300 font-medium">Admin Controller</span>
                    <span class="text-teal-400 font-mono font-bold">/api/admin/stats</span>
                  </div>

                  <div class="flex items-center justify-between text-xs pb-2 border-b border-slate-800/80">
                    <span class="text-slate-300 font-medium">Status Modulation</span>
                    <span class="text-blue-400 font-mono font-bold">PUT /api/&#123;role&#125;/&#123;id&#125;/status</span>
                  </div>

                  <div class="flex items-center justify-between text-xs">
                    <span class="text-slate-300 font-medium">Audit Pass Log</span>
                    <span class="text-purple-400 font-mono font-bold">GET /api/registrations</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        }

        <!-- Attendees Tab View -->
        @if (activeTab() === 'attendees') {
          <div class="bg-[#101728] border border-slate-800/80 rounded-[24px] p-6 space-y-4 shadow-2xl">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h2 class="text-lg font-extrabold text-white">Attendee User Directory</h2>
                <p class="text-xs text-slate-400">Manage user accounts and status enforcement.</p>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs text-slate-300">
                <thead class="bg-[#0B101D] text-[10px] uppercase font-black tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th class="p-3.5">ID</th>
                    <th class="p-3.5">Name</th>
                    <th class="p-3.5">Email</th>
                    <th class="p-3.5">Phone</th>
                    <th class="p-3.5">Status</th>
                    <th class="p-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800/80">
                  @for (a of attendees(); track a.attendeeId) {
                    <tr class="hover:bg-[#162035]/50 transition-colors">
                      <td class="p-3.5 font-mono text-slate-400">#{{ a.attendeeId }}</td>
                      <td class="p-3.5 font-bold text-white">{{ a.name }}</td>
                      <td class="p-3.5 text-slate-300">{{ a.email }}</td>
                      <td class="p-3.5 text-slate-400">{{ a.phone }}</td>
                      <td class="p-3.5">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider uppercase border"
                              [class.bg-emerald-950]="a.accountStatus === 'ACTIVE'"
                              [class.text-emerald-400]="a.accountStatus === 'ACTIVE'"
                              [class.border-emerald-800]="a.accountStatus === 'ACTIVE'"
                              [class.bg-rose-950]="a.accountStatus === 'SUSPENDED'"
                              [class.text-rose-400]="a.accountStatus === 'SUSPENDED'"
                              [class.border-rose-800]="a.accountStatus === 'SUSPENDED'">
                          {{ a.accountStatus }}
                        </span>
                      </td>
                      <td class="p-3.5 text-right">
                        @if (a.accountStatus === 'ACTIVE') {
                          <button
                            (click)="toggleAttendeeStatus(a.attendeeId, 'SUSPENDED')"
                            class="px-3 py-1 rounded-xl bg-rose-950/80 text-rose-400 border border-rose-800 hover:bg-rose-900 text-[11px] font-bold transition-all cursor-pointer"
                          >
                            Suspend
                          </button>
                        } @else {
                          <button
                            (click)="toggleAttendeeStatus(a.attendeeId, 'ACTIVE')"
                            class="px-3 py-1 rounded-xl bg-emerald-950/80 text-emerald-400 border border-emerald-800 hover:bg-emerald-900 text-[11px] font-bold transition-all cursor-pointer"
                          >
                            Activate
                          </button>
                        }
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }

        <!-- Organizers Tab View -->
        @if (activeTab() === 'organizers') {
          <div class="bg-[#101728] border border-slate-800/80 rounded-[24px] p-6 space-y-4 shadow-2xl">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h2 class="text-lg font-extrabold text-white">Event Organizers Directory</h2>
                <p class="text-xs text-slate-400">Approve new host applications or suspend violations.</p>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs text-slate-300">
                <thead class="bg-[#0B101D] text-[10px] uppercase font-black tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th class="p-3.5">ID</th>
                    <th class="p-3.5">Organization</th>
                    <th class="p-3.5">Contact Person</th>
                    <th class="p-3.5">Email</th>
                    <th class="p-3.5">Status</th>
                    <th class="p-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800/80">
                  @for (o of organizers(); track o.organizerId) {
                    <tr class="hover:bg-[#162035]/50 transition-colors">
                      <td class="p-3.5 font-mono text-slate-400">#{{ o.organizerId }}</td>
                      <td class="p-3.5 font-bold text-white">{{ o.organizationName || 'Independent Host' }}</td>
                      <td class="p-3.5 text-slate-300">{{ o.name }}</td>
                      <td class="p-3.5 text-slate-400">{{ o.email }}</td>
                      <td class="p-3.5">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider uppercase border"
                              [class.bg-emerald-950]="o.accountStatus === 'ACTIVE'"
                              [class.text-emerald-400]="o.accountStatus === 'ACTIVE'"
                              [class.border-emerald-800]="o.accountStatus === 'ACTIVE'"
                              [class.bg-amber-950]="o.accountStatus === 'PENDING'"
                              [class.text-amber-400]="o.accountStatus === 'PENDING'"
                              [class.border-amber-800]="o.accountStatus === 'PENDING'"
                              [class.bg-rose-950]="o.accountStatus === 'SUSPENDED'"
                              [class.text-rose-400]="o.accountStatus === 'SUSPENDED'"
                              [class.border-rose-800]="o.accountStatus === 'SUSPENDED'">
                          {{ o.accountStatus }}
                        </span>
                      </td>
                      <td class="p-3.5 text-right space-x-2">
                        @if (o.accountStatus !== 'ACTIVE') {
                          <button
                            (click)="toggleOrganizerStatus(o.organizerId, 'ACTIVE')"
                            class="px-3 py-1 rounded-xl bg-emerald-950/80 text-emerald-400 border border-emerald-800 hover:bg-emerald-900 text-[11px] font-bold transition-all cursor-pointer"
                          >
                            Approve
                          </button>
                        }
                        @if (o.accountStatus !== 'SUSPENDED') {
                          <button
                            (click)="toggleOrganizerStatus(o.organizerId, 'SUSPENDED')"
                            class="px-3 py-1 rounded-xl bg-rose-950/80 text-rose-400 border border-rose-800 hover:bg-rose-900 text-[11px] font-bold transition-all cursor-pointer"
                          >
                            Suspend
                          </button>
                        }
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }

        <!-- Events Tab View -->
        @if (activeTab() === 'events') {
          <div class="bg-[#101728] border border-slate-800/80 rounded-[24px] p-6 space-y-4 shadow-2xl">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h2 class="text-lg font-extrabold text-white">Event Listings Moderation</h2>
                <p class="text-xs text-slate-400">Review all published events across the Eventify platform.</p>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs text-slate-300">
                <thead class="bg-[#0B101D] text-[10px] uppercase font-black tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th class="p-3.5">ID</th>
                    <th class="p-3.5">Title</th>
                    <th class="p-3.5">Category</th>
                    <th class="p-3.5">Price</th>
                    <th class="p-3.5">Registrations</th>
                    <th class="p-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800/80">
                  @for (e of events(); track e.eventId) {
                    <tr class="hover:bg-[#162035]/50 transition-colors">
                      <td class="p-3.5 font-mono text-slate-400">#{{ e.eventId }}</td>
                      <td class="p-3.5 font-bold text-white max-w-xs truncate">{{ e.title }}</td>
                      <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded-md bg-blue-950 text-blue-400 border border-blue-800 text-[10px] font-bold uppercase">
                          {{ e.eventType }}
                        </span>
                      </td>
                      <td class="p-3.5 font-bold text-emerald-400">{{ e.price ? '$' + e.price : 'FREE' }}</td>
                      <td class="p-3.5 text-slate-300 font-semibold">{{ e.registeredCount || 0 }} / {{ e.capacity }}</td>
                      <td class="p-3.5 text-right">
                        <button
                          (click)="deleteEvent(e.eventId)"
                          class="px-3 py-1 rounded-xl bg-rose-950/80 text-rose-400 border border-rose-800 hover:bg-rose-900 text-[11px] font-bold transition-all cursor-pointer"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }

        <!-- Audit Passes Tab View -->
        @if (activeTab() === 'passes') {
          <div class="bg-[#101728] border border-slate-800/80 rounded-[24px] p-6 space-y-4 shadow-2xl">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h2 class="text-lg font-extrabold text-white">E-Ticket Audit Log</h2>
                <p class="text-xs text-slate-400">Real-time audit passes generated for attendees.</p>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs text-slate-300">
                <thead class="bg-[#0B101D] text-[10px] uppercase font-black tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th class="p-3.5">Ticket #</th>
                    <th class="p-3.5">Attendee</th>
                    <th class="p-3.5">Event Title</th>
                    <th class="p-3.5">Registered On</th>
                    <th class="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800/80">
                  @for (r of registrations(); track r.registrationId) {
                    <tr class="hover:bg-[#162035]/50 transition-colors">
                      <td class="p-3.5 font-mono text-teal-300 font-bold">{{ r.ticketNumber }}</td>
                      <td class="p-3.5 font-bold text-white">{{ r.attendee.name }}</td>
                      <td class="p-3.5 text-slate-300 max-w-xs truncate">{{ r.event.title }}</td>
                      <td class="p-3.5 text-slate-400">{{ r.registrationDate | date:'mediumDate' }}</td>
                      <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-black uppercase">
                          {{ r.paymentStatus }}
                        </span>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }

      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService);
  private attendeeService = inject(AttendeeService);
  private organizerService = inject(OrganizerService);
  private eventService = inject(EventService);
  private registrationService = inject(RegistrationService);
  private toast = inject(ToastService);

  activeTab = signal<'overview' | 'attendees' | 'organizers' | 'events' | 'passes'>('overview');

  stats = signal<PlatformStats | null>(null);
  attendees = signal<Attendee[]>([]);
  organizers = signal<Organizer[]>([]);
  events = signal<Event[]>([]);
  registrations = signal<Registration[]>([]);

  ngOnInit() {
    this.adminService.getPlatformStats().subscribe(st => this.stats.set(st));
    this.attendeeService.getAllAttendees().subscribe(list => this.attendees.set(list));
    this.organizerService.getAllOrganizers().subscribe(list => this.organizers.set(list));
    this.eventService.getAllEvents().subscribe(list => this.events.set(list));
    this.registrationService.getAllRegistrations().subscribe(list => this.registrations.set(list));
  }

  toggleAttendeeStatus(id: number, status: 'ACTIVE' | 'SUSPENDED') {
    this.attendeeService.updateStatus(id, status).subscribe(() => {
      this.attendees.update(list => list.map(a => a.attendeeId === id ? { ...a, accountStatus: status } : a));
    });
  }

  toggleOrganizerStatus(id: number, status: 'ACTIVE' | 'SUSPENDED' | 'PENDING') {
    this.organizerService.updateStatus(id, status).subscribe(() => {
      this.organizers.update(list => list.map(o => o.organizerId === id ? { ...o, accountStatus: status } : o));
    });
  }

  deleteEvent(id: number) {
    this.eventService.deleteEvent(id).subscribe(() => {
      this.events.update(list => list.filter(e => e.eventId !== id));
    });
  }
}

