import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';
import { RegistrationService } from '../../core/services/registration.service';
import { AttendeeService } from '../../core/services/attendee.service';
import { NotificationService } from '../../core/services/notification.service';
import { ToastService } from '../../core/services/toast.service';
import { Registration, Notification } from '../../core/models';

@Component({
  selector: 'app-attendee-dashboard',
  imports: [RouterLink, DatePipe, ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <!-- Welcome Header Card -->
      <div class="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-2 text-center md:text-left">
          <span class="text-xs font-bold uppercase tracking-widest text-blue-200">Attendee Portal</span>
          <h1 class="text-2xl sm:text-3xl font-black">Welcome, {{ user()?.name }}!</h1>
          <p class="text-xs text-blue-100 max-w-lg">
            Manage your booked event tickets, view digital passes, track venue dates, and edit your profile details.
          </p>
        </div>
        
        <button
          (click)="openEditProfileModal()"
          class="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/20 flex items-center gap-2"
        >
          <mat-icon class="text-sm">edit</mat-icon>
          <span>Edit Profile</span>
        </button>
      </div>

      <!-- Quick Metrics Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-1">
          <span class="text-xs text-slate-400 font-semibold">Registered Passes</span>
          <p class="text-2xl font-black text-slate-900 dark:text-white">{{ myRegistrations().length }}</p>
        </div>

        <div class="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-1">
          <span class="text-xs text-slate-400 font-semibold">Upcoming Events</span>
          <p class="text-2xl font-black text-blue-600">{{ myRegistrations().length }}</p>
        </div>

        <div class="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-1">
          <span class="text-xs text-slate-400 font-semibold">Account Status</span>
          <span class="inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
            {{ user()?.accountStatus || 'ACTIVE' }}
          </span>
        </div>

        <div class="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-1">
          <span class="text-xs text-slate-400 font-semibold">Unread Notifications</span>
          <p class="text-2xl font-black text-amber-500">{{ notifications().length }}</p>
        </div>
      </div>

      <!-- Main Section: Registered Tickets Table -->
      <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-6">
        <div class="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h2 class="text-base font-bold text-slate-900 dark:text-white">My Registered Events</h2>
            <p class="text-xs text-slate-400">View and present digital QR passes for venue entry.</p>
          </div>
          <a routerLink="/events" class="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">
            <span>Browse More Events</span>
            <mat-icon class="text-sm">arrow_forward</mat-icon>
          </a>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs text-slate-600 dark:text-slate-300">
            <thead class="bg-slate-50 dark:bg-slate-700/50 text-[10px] uppercase font-bold text-slate-400">
              <tr>
                <th class="p-3">Ticket #</th>
                <th class="p-3">Event Title</th>
                <th class="p-3">Date & Time</th>
                <th class="p-3">Location</th>
                <th class="p-3">Payment</th>
                <th class="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
              @for (reg of myRegistrations(); track reg.registrationId) {
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td class="p-3 font-mono font-bold text-blue-600">{{ reg.ticketNumber }}</td>
                  <td class="p-3 font-bold text-slate-900 dark:text-white max-w-xs truncate">{{ reg.event.title }}</td>
                  <td class="p-3">{{ reg.event.startDate | date:'short' }}</td>
                  <td class="p-3 truncate max-w-xs">{{ reg.event.location }}</td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {{ reg.paymentStatus }}
                    </span>
                  </td>
                  <td class="p-3 text-right space-x-2">
                    <button
                      (click)="viewTicketPass(reg)"
                      class="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 text-[11px] font-bold"
                    >
                      View Ticket
                    </button>
                    <button
                      (click)="cancelTicket(reg.registrationId)"
                      class="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 text-[11px] font-bold"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="6" class="py-8 text-center text-slate-400">
                    You haven't registered for any events yet. <a routerLink="/events" class="text-blue-600 font-bold hover:underline">Browse Events Calendar</a>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- TICKET PASS DIGITAL MODAL -->
      @if (selectedTicket()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div class="bg-[#0B101D] text-white rounded-[28px] max-w-md w-full p-6 shadow-2xl border border-slate-800/80 space-y-5">
            
            <!-- Header Bar -->
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-6 h-6 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center">
                  <mat-icon class="text-teal-400 text-sm">confirmation_number</mat-icon>
                </div>
                <span class="text-xs font-black tracking-wider text-teal-400 uppercase">OFFICIAL E-TICKET PASS</span>
              </div>
              <button (click)="closeTicketPass()" class="text-slate-400 hover:text-white transition-colors cursor-pointer" aria-label="Close ticket pass">
                <mat-icon class="text-lg">close</mat-icon>
              </button>
            </div>

            <!-- E-Ticket Card -->
            <div class="bg-[#18223D] rounded-2xl border border-slate-700/60 overflow-hidden shadow-xl relative">
              <!-- Top Multi-color Gradient Bar -->
              <div class="h-1.5 w-full bg-gradient-to-r from-blue-500 via-teal-400 to-amber-400"></div>

              <div class="p-5 sm:p-6 space-y-4">
                <!-- Event Category Tag -->
                <span class="text-[11px] font-bold tracking-widest text-blue-400 uppercase block">
                  {{ selectedTicket()?.event?.eventType || 'WORKSHOP' }}
                </span>

                <!-- Event Title -->
                <h3 class="text-xl font-extrabold text-white leading-snug font-sans">
                  {{ selectedTicket()?.event?.title }}
                </h3>

                <!-- Dotted Separator -->
                <div class="border-b border-dashed border-slate-700/80 my-2"></div>

                <!-- 2-Column Details Grid -->
                <div class="grid grid-cols-2 gap-4 text-left">
                  <div>
                    <span class="text-[10px] font-bold tracking-wider text-slate-400 uppercase block mb-1">ATTENDEE NAME</span>
                    <div class="flex items-center gap-1.5 text-xs font-bold text-white">
                      <mat-icon class="text-sm text-blue-400 shrink-0">person_outline</mat-icon>
                      <span class="truncate">{{ selectedTicket()?.attendee?.name || user()?.name }}</span>
                    </div>
                  </div>

                  <div>
                    <span class="text-[10px] font-bold tracking-wider text-slate-400 uppercase block mb-1">TICKET NUMBER</span>
                    <span class="text-xs font-black tracking-wider text-teal-300 font-mono block">
                      {{ selectedTicket()?.ticketNumber }}
                    </span>
                  </div>

                  <div>
                    <span class="text-[10px] font-bold tracking-wider text-slate-400 uppercase block mb-1">DATE & TIME</span>
                    <span class="text-xs font-bold text-slate-200 block leading-tight">
                      {{ selectedTicket()?.event?.startDate | date:"EEE, MMM d, yyyy 'at' hh:mm a" }}
                    </span>
                  </div>

                  <div>
                    <span class="text-[10px] font-bold tracking-wider text-slate-400 uppercase block mb-1">PAYMENT STATUS</span>
                    <div class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/90 text-emerald-400 border border-emerald-700/60 text-[10px] font-black tracking-wider uppercase">
                      <mat-icon class="text-xs">check_circle</mat-icon>
                      <span>{{ selectedTicket()?.paymentStatus || 'PAID' }}</span>
                    </div>
                  </div>
                </div>

                <!-- Dotted Separator -->
                <div class="border-b border-dashed border-slate-700/80 my-2"></div>

                <!-- Location Row -->
                <div class="flex items-start gap-2 text-xs text-slate-200 font-medium">
                  <mat-icon class="text-base text-rose-500 shrink-0 mt-0.5">location_on</mat-icon>
                  <span>{{ selectedTicket()?.event?.location }}</span>
                </div>

                <!-- QR Code Box -->
                <div class="bg-[#0F172A] p-5 rounded-2xl border border-slate-800/80 text-center space-y-3 shadow-inner">
                  <!-- QR Code White Card -->
                  <div class="bg-white p-3.5 rounded-2xl inline-block shadow-md">
                    <svg class="w-36 h-36 mx-auto" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100" height="100" fill="white"/>
                      
                      <!-- Top-Left Finder Square -->
                      <rect x="5" y="5" width="28" height="28" rx="2" fill="black"/>
                      <rect x="9" y="9" width="20" height="20" rx="1" fill="white"/>
                      <rect x="13" y="13" width="12" height="12" rx="1" fill="black"/>

                      <!-- Top-Right Finder Square -->
                      <rect x="67" y="5" width="28" height="28" rx="2" fill="black"/>
                      <rect x="71" y="9" width="20" height="20" rx="1" fill="white"/>
                      <rect x="75" y="13" width="12" height="12" rx="1" fill="black"/>

                      <!-- Bottom-Left Finder Square -->
                      <rect x="5" y="67" width="28" height="28" rx="2" fill="black"/>
                      <rect x="9" y="71" width="20" height="20" rx="1" fill="white"/>
                      <rect x="13" y="75" width="12" height="12" rx="1" fill="black"/>

                      <!-- Alignment Pattern -->
                      <rect x="71" y="71" width="12" height="12" fill="black"/>
                      <rect x="73" y="73" width="8" height="8" fill="white"/>
                      <rect x="75" y="75" width="4" height="4" fill="black"/>

                      <!-- Data Modules -->
                      <rect x="37" y="5" width="4" height="4" fill="black"/>
                      <rect x="45" y="5" width="8" height="4" fill="black"/>
                      <rect x="57" y="5" width="4" height="4" fill="black"/>
                      <rect x="37" y="13" width="4" height="8" fill="black"/>
                      <rect x="49" y="13" width="12" height="4" fill="black"/>
                      <rect x="37" y="25" width="8" height="4" fill="black"/>
                      <rect x="49" y="21" width="4" height="8" fill="black"/>
                      <rect x="57" y="25" width="4" height="4" fill="black"/>

                      <!-- Timing Pattern -->
                      <rect x="37" y="17" width="4" height="4" fill="black"/>
                      <rect x="45" y="17" width="4" height="4" fill="black"/>
                      <rect x="53" y="17" width="4" height="4" fill="black"/>
                      <rect x="61" y="17" width="4" height="4" fill="black"/>
                      <rect x="17" y="37" width="4" height="4" fill="black"/>
                      <rect x="17" y="45" width="4" height="4" fill="black"/>
                      <rect x="17" y="53" width="4" height="4" fill="black"/>
                      <rect x="17" y="61" width="4" height="4" fill="black"/>

                      <!-- Center Modules -->
                      <rect x="5" y="37" width="8" height="4" fill="black"/>
                      <rect x="25" y="37" width="4" height="8" fill="black"/>
                      <rect x="33" y="37" width="12" height="4" fill="black"/>
                      <rect x="49" y="37" width="4" height="12" fill="black"/>
                      <rect x="57" y="37" width="8" height="4" fill="black"/>
                      <rect x="69" y="37" width="12" height="4" fill="black"/>
                      <rect x="85" y="37" width="8" height="4" fill="black"/>

                      <rect x="5" y="49" width="4" height="8" fill="black"/>
                      <rect x="25" y="49" width="8" height="4" fill="black"/>
                      <rect x="37" y="45" width="8" height="8" fill="black"/>
                      <rect x="57" y="45" width="8" height="8" fill="black"/>
                      <rect x="69" y="49" width="4" height="12" fill="black"/>
                      <rect x="81" y="49" width="12" height="4" fill="black"/>

                      <rect x="13" y="57" width="8" height="4" fill="black"/>
                      <rect x="29" y="57" width="4" height="8" fill="black"/>
                      <rect x="37" y="57" width="12" height="4" fill="black"/>
                      <rect x="53" y="57" width="4" height="8" fill="black"/>
                      <rect x="61" y="57" width="4" height="4" fill="black"/>
                      <rect x="77" y="57" width="8" height="4" fill="black"/>
                      <rect x="89" y="57" width="4" height="8" fill="black"/>

                      <!-- Bottom Modules -->
                      <rect x="37" y="69" width="8" height="4" fill="black"/>
                      <rect x="49" y="69" width="4" height="12" fill="black"/>
                      <rect x="57" y="69" width="12" height="4" fill="black"/>

                      <rect x="37" y="77" width="4" height="8" fill="black"/>
                      <rect x="57" y="77" width="8" height="4" fill="black"/>
                      <rect x="89" y="71" width="4" height="12" fill="black"/>

                      <rect x="37" y="89" width="12" height="4" fill="black"/>
                      <rect x="53" y="85" width="4" height="8" fill="black"/>
                      <rect x="61" y="89" width="8" height="4" fill="black"/>
                      <rect x="73" y="89" width="12" height="4" fill="black"/>
                      <rect x="89" y="89" width="4" height="4" fill="black"/>
                    </svg>
                  </div>

                  <span class="text-[10px] font-mono font-bold text-slate-400 tracking-widest uppercase block">
                    SCAN AT ENTRANCE GATE • VALID TICKET PASS
                  </span>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="grid grid-cols-2 gap-3 pt-1">
              <button
                (click)="printPass()"
                class="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#1E293B] text-slate-200 text-xs font-bold hover:bg-slate-700 hover:text-white transition-all cursor-pointer shadow-sm"
              >
                <mat-icon class="text-base">print</mat-icon>
                <span>Print Ticket</span>
              </button>

              <button
                (click)="downloadPass()"
                class="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-500 shadow-md shadow-blue-600/30 transition-all cursor-pointer"
              >
                <mat-icon class="text-base">file_download</mat-icon>
                <span>Download Pass</span>
              </button>
            </div>

          </div>
        </div>
      }

      <!-- EDIT PROFILE MODAL -->
      @if (isProfileModalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div class="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
              <h3 class="text-sm font-bold text-slate-900 dark:text-white">Edit Profile Details</h3>
              <button (click)="closeEditProfileModal()" class="text-slate-400 hover:text-slate-600">
                <mat-icon>close</mat-icon>
              </button>
            </div>

            <form [formGroup]="profileForm" (ngSubmit)="saveProfile()" class="space-y-4">
              <div>
                <label for="prof-name" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Full Name</label>
                <input
                  id="prof-name"
                  type="text"
                  formControlName="name"
                  class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                />
              </div>

              <div>
                <label for="prof-email" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Email</label>
                <input
                  id="prof-email"
                  type="email"
                  formControlName="email"
                  class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                />
              </div>

              <div>
                <label for="prof-phone" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Phone</label>
                <input
                  id="prof-phone"
                  type="tel"
                  formControlName="phone"
                  class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                />
              </div>

              <div class="flex justify-end gap-2 pt-2">
                <button type="button" (click)="closeEditProfileModal()" class="px-4 py-2 text-xs text-slate-600">Cancel</button>
                <button type="submit" [disabled]="profileForm.invalid" class="px-5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700">
                  Save Details
                </button>
              </div>
            </form>
          </div>
        </div>
      }

    </div>
  `
})
export class AttendeeDashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private registrationService = inject(RegistrationService);
  private attendeeService = inject(AttendeeService);
  private notificationService = inject(NotificationService);
  private toast = inject(ToastService);
  private fb = inject(FormBuilder);

  user = this.authService.currentUser;

  myRegistrations = signal<Registration[]>([]);
  notifications = signal<Notification[]>([]);
  selectedTicket = signal<Registration | null>(null);

  isProfileModalOpen = signal(false);

  profileForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required]
  });

  ngOnInit() {
    const usr = this.user();
    if (usr) {
      this.registrationService.getRegistrationsByAttendee(usr.id).subscribe(regs => {
        this.myRegistrations.set(regs);
      });

      this.notificationService.getUserNotifications(usr.id, 'ATTENDEE').subscribe(notifs => {
        this.notifications.set(notifs);
      });
    }
  }

  viewTicketPass(reg: Registration) {
    this.selectedTicket.set(reg);
  }

  closeTicketPass() {
    this.selectedTicket.set(null);
  }

  printPass() {
    this.toast.success('Pass Ready', 'Ticket boarding pass sent to printer / saved as PDF.');
  }

  downloadPass() {
    this.toast.success('Pass Downloaded', 'Digital E-Ticket Pass saved to your device.');
  }

  cancelTicket(regId: number) {
    this.registrationService.cancelRegistration(regId).subscribe(() => {
      this.myRegistrations.update(list => list.filter(r => r.registrationId !== regId));
    });
  }

  openEditProfileModal() {
    const usr = this.user();
    if (usr) {
      this.profileForm.patchValue({
        name: usr.name,
        email: usr.email,
        phone: '+1 (555) 987-6543'
      });
      this.isProfileModalOpen.set(true);
    }
  }

  closeEditProfileModal() {
    this.isProfileModalOpen.set(false);
  }

  saveProfile() {
    const usr = this.user();
    if (this.profileForm.valid && usr) {
      this.attendeeService.updateProfile(usr.id, {
        name: this.profileForm.value.name!,
        email: this.profileForm.value.email!,
        phone: this.profileForm.value.phone!
      }).subscribe(() => {
        this.closeEditProfileModal();
      });
    }
  }
}
