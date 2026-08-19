import { ChangeDetectionStrategy, Component, inject, signal, computed, OnInit } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { EventService } from '../../core/services/event.service';
import { AuthService } from '../../core/services/auth.service';
import { RegistrationService } from '../../core/services/registration.service';
import { ToastService } from '../../core/services/toast.service';
import { Event, Registration, Organizer } from '../../core/models';

@Component({
  selector: 'app-organizer-dashboard',
  imports: [DatePipe, CurrencyPipe, ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <!-- Welcome & Action Header -->
      <div class="bg-gradient-to-r from-teal-600 to-blue-700 text-white rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-2 text-center md:text-left">
          <span class="text-xs font-bold uppercase tracking-widest text-teal-200">Organizer Management Console</span>
          <h1 class="text-2xl sm:text-3xl font-black">{{ user()?.organizationName || user()?.name }}</h1>
          <p class="text-xs text-teal-100 max-w-lg">
            Create new events, track ticket revenue sales, view registered attendees, and update event details.
          </p>
        </div>

        <button
          (click)="openCreateEventModal()"
          class="px-5 py-3 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold transition-all shadow-lg flex items-center gap-2 shrink-0"
        >
          <mat-icon class="text-base text-teal-600">add_circle</mat-icon>
          <span>Create New Event</span>
        </button>
      </div>

      <!-- Financial & Operations Statistics Cards -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <!-- Total Revenue Card -->
        <div class="p-5 glass-card rounded-2xl shadow-sm space-y-1">
          <span class="text-xs text-slate-400 font-semibold">Total Revenue Sales</span>
          <p class="text-2xl font-black text-emerald-600">{{ totalRevenue() | currency:'USD':'symbol':'1.0-0' }}</p>
          <span class="text-[10px] text-emerald-800 font-bold bg-emerald-100 px-2 py-0.5 rounded-full">+18.4% this month</span>
        </div>

        <div class="p-5 glass-card rounded-2xl shadow-sm space-y-1">
          <span class="text-xs text-slate-400 font-semibold">Published Events</span>
          <p class="text-2xl font-black text-slate-900 dark:text-white">{{ myEvents().length }}</p>
        </div>

        <div class="p-5 glass-card rounded-2xl shadow-sm space-y-1">
          <span class="text-xs text-slate-400 font-semibold">Confirmed Attendees</span>
          <p class="text-2xl font-black text-blue-600">{{ totalAttendees() }}</p>
        </div>

        <div class="p-5 glass-card rounded-2xl shadow-sm space-y-1">
          <span class="text-xs text-slate-400 font-semibold">Capacity Fill Rate</span>
          <p class="text-2xl font-black text-amber-500">{{ fillRate() }}%</p>
        </div>

      </div>

      <!-- Events Management Table -->
      <div class="glass-card rounded-3xl p-6 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h2 class="text-base font-bold text-slate-900 dark:text-white">Events Published By You</h2>
            <p class="text-xs text-slate-400">Manage capacities, edit event specifications, or delete listings.</p>
          </div>

          <button
            (click)="openCreateEventModal()"
            class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all flex items-center gap-1.5 self-start sm:self-auto"
          >
            <mat-icon class="text-sm">add</mat-icon>
            <span>Publish Event</span>
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs text-slate-600 dark:text-slate-300">
            <thead class="bg-slate-50 dark:bg-slate-700/50 text-[10px] uppercase font-bold text-slate-400">
              <tr>
                <th class="p-3">Event Title</th>
                <th class="p-3">Type</th>
                <th class="p-3">Start Date</th>
                <th class="p-3">Price</th>
                <th class="p-3">Registrations</th>
                <th class="p-3">Status</th>
                <th class="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
              @for (ev of myEvents(); track ev.eventId) {
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                  <td class="p-3 font-bold text-slate-900 dark:text-white max-w-xs truncate">{{ ev.title }}</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">{{ ev.eventType }}</span></td>
                  <td class="p-3">{{ ev.startDate | date:'mediumDate' }}</td>
                  <td class="p-3 font-bold">{{ ev.price === 0 ? 'FREE' : (ev.price | currency:'USD') }}</td>
                  <td class="p-3">
                    <span class="font-bold text-blue-600">{{ ev.registeredCount || 0 }}</span> / {{ ev.capacity }}
                  </td>
                  <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {{ ev.status }}
                    </span>
                  </td>
                  <td class="p-3 text-right space-x-1">
                    <button
                      (click)="viewEventAttendees(ev)"
                      class="px-2.5 py-1.5 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 text-[11px] font-bold"
                      title="View Attendee List"
                    >
                      Attendees
                    </button>
                    <button
                      (click)="openEditEventModal(ev)"
                      class="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 text-[11px] font-bold"
                      title="Edit Event Details"
                    >
                      Edit
                    </button>
                    <button
                      (click)="deleteEvent(ev.eventId)"
                      class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 text-[11px] font-bold"
                      title="Delete Event"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="7" class="py-8 text-center text-slate-400">
                    No events published yet. Click "Create New Event" to publish your first conference or workshop.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- CREATE / EDIT EVENT MODAL -->
      @if (isEventModalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div class="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-700">
              <h3 class="text-base font-bold text-slate-900 dark:text-white">
                {{ editingEventId() ? 'Update Event Specifications' : 'Publish New Event' }}
              </h3>
              <button (click)="closeEventModal()" class="text-slate-400 hover:text-slate-600">
                <mat-icon>close</mat-icon>
              </button>
            </div>

            <form [formGroup]="eventForm" (ngSubmit)="saveEvent()" class="space-y-4">
              
              <div>
                <label for="ev-title" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Event Title</label>
                <input
                  id="ev-title"
                  type="text"
                  formControlName="title"
                  placeholder="e.g. Annual Java Full Stack Summit"
                  class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="ev-type" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Event Type</label>
                  <select
                    id="ev-type"
                    formControlName="eventType"
                    class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                  >
                    <option value="Technology">Technology</option>
                    <option value="Design">Design</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Business">Business</option>
                    <option value="Entertainment">Entertainment</option>
                  </select>
                </div>

                <div>
                  <label for="ev-location" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Location Venue</label>
                  <input
                    id="ev-location"
                    type="text"
                    formControlName="location"
                    placeholder="e.g. Convention Center, San Francisco, CA"
                    class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="ev-start" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Start Date & Time</label>
                  <input
                    id="ev-start"
                    type="datetime-local"
                    formControlName="startDate"
                    class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                  />
                </div>

                <div>
                  <label for="ev-end" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">End Date & Time</label>
                  <input
                    id="ev-end"
                    type="datetime-local"
                    formControlName="endDate"
                    class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="ev-capacity" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Max Seat Capacity</label>
                  <input
                    id="ev-capacity"
                    type="number"
                    formControlName="capacity"
                    placeholder="500"
                    class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                  />
                </div>

                <div>
                  <label for="ev-price" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Ticket Price ($ USD)</label>
                  <input
                    id="ev-price"
                    type="number"
                    formControlName="price"
                    placeholder="0 for Free"
                    class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                  />
                </div>
              </div>

              <div>
                <label for="ev-img" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Image Banner URL</label>
                <input
                  id="ev-img"
                  type="text"
                  formControlName="imageUrl"
                  placeholder="https://images.unsplash.com/..."
                  class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                />
              </div>

              <div>
                <label for="ev-desc" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Detailed Description</label>
                <textarea
                  id="ev-desc"
                  formControlName="description"
                  rows="4"
                  placeholder="Write an enticing description of keynote speakers, tracks, and benefits..."
                  class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600"
                ></textarea>
              </div>

              <div class="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                <button type="button" (click)="closeEventModal()" class="px-4 py-2 text-xs text-slate-600">Cancel</button>
                <button type="submit" [disabled]="eventForm.invalid" class="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700">
                  {{ editingEventId() ? 'Save Changes' : 'Publish Event' }}
                </button>
              </div>

            </form>
          </div>
        </div>
      }

      <!-- VIEW ATTENDEES DRAWER MODAL -->
      @if (selectedEventForAttendees()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            
            <div class="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-700">
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider text-teal-600">Attendee Roster</span>
                <h3 class="text-sm font-bold text-slate-900 dark:text-white">{{ selectedEventForAttendees()?.title }}</h3>
              </div>
              <button (click)="closeAttendeesDrawer()" class="text-slate-400 hover:text-slate-600">
                <mat-icon>close</mat-icon>
              </button>
            </div>

            <div class="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700 text-xs">
              @for (reg of eventRegistrations(); track reg.registrationId) {
                <div class="py-3 flex items-center justify-between">
                  <div>
                    <h4 class="font-bold text-slate-900 dark:text-white">{{ reg.attendee.name }}</h4>
                    <p class="text-[11px] text-slate-400">{{ reg.attendee.email }}</p>
                  </div>
                  <div class="text-right">
                    <span class="font-mono font-bold text-blue-600 text-[11px] block">{{ reg.ticketNumber }}</span>
                    <span class="text-[10px] text-slate-400">{{ reg.registrationDate | date:'short' }}</span>
                  </div>
                </div>
              } @empty {
                <div class="py-8 text-center text-slate-400">No registered attendees found for this event yet.</div>
              }
            </div>

            <div class="flex justify-end pt-2">
              <button (click)="closeAttendeesDrawer()" class="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl">Close Roster</button>
            </div>

          </div>
        </div>
      }

    </div>
  `
})
export class OrganizerDashboardComponent implements OnInit {
  private eventService = inject(EventService);
  private authService = inject(AuthService);
  private registrationService = inject(RegistrationService);
  private toast = inject(ToastService);
  private fb = inject(FormBuilder);

  user = this.authService.currentUser;
  myEvents = this.eventService.eventsList;

  isEventModalOpen = signal(false);
  editingEventId = signal<number | null>(null);

  selectedEventForAttendees = signal<Event | null>(null);
  eventRegistrations = signal<Registration[]>([]);

  eventForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(4)]],
    eventType: ['Technology', Validators.required],
    location: ['', Validators.required],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required],
    capacity: [300, [Validators.required, Validators.min(1)]],
    price: [99, [Validators.required, Validators.min(0)]],
    imageUrl: ['https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'],
    description: ['', [Validators.required, Validators.minLength(10)]]
  });

  totalRevenue = computed(() => {
    return this.myEvents().reduce((acc, ev) => acc + (ev.price * (ev.registeredCount || 0)), 0);
  });

  totalAttendees = computed(() => {
    return this.myEvents().reduce((acc, ev) => acc + (ev.registeredCount || 0), 0);
  });

  fillRate = computed(() => {
    const totalCap = this.myEvents().reduce((acc, ev) => acc + ev.capacity, 0);
    if (!totalCap) return 0;
    return Math.round((this.totalAttendees() / totalCap) * 100);
  });

  ngOnInit() {
    this.eventService.getAllEvents().subscribe();
  }

  openCreateEventModal() {
    this.editingEventId.set(null);
    this.eventForm.reset({
      eventType: 'Technology',
      capacity: 300,
      price: 99,
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'
    });
    this.isEventModalOpen.set(true);
  }

  openEditEventModal(event: Event) {
    this.editingEventId.set(event.eventId);
    this.eventForm.patchValue({
      title: event.title,
      eventType: event.eventType,
      location: event.location,
      startDate: event.startDate ? event.startDate.substring(0, 16) : '',
      endDate: event.endDate ? event.endDate.substring(0, 16) : '',
      capacity: event.capacity,
      price: event.price,
      imageUrl: event.imageUrl || '',
      description: event.description
    });
    this.isEventModalOpen.set(true);
  }

  closeEventModal() {
    this.isEventModalOpen.set(false);
  }

  saveEvent() {
    if (this.eventForm.valid) {
      const val = this.eventForm.value;
      const usr = this.user();

      const organizerMock: Organizer = {
        organizerId: usr?.id || 10,
        name: usr?.name || 'Sarah Connor',
        email: usr?.email || 'organizer@eventify.com',
        phone: '+1 (555) 234-5678',
        organizationName: usr?.organizationName || 'Global Tech Summits Inc.',
        accountStatus: 'ACTIVE',
        createdAt: '2025-01-15'
      };

      if (this.editingEventId()) {
        this.eventService.updateEvent(this.editingEventId()!, {
          title: val.title!,
          eventType: val.eventType!,
          location: val.location!,
          startDate: val.startDate!,
          endDate: val.endDate!,
          capacity: Number(val.capacity),
          price: Number(val.price),
          imageUrl: val.imageUrl!,
          description: val.description!
        }).subscribe(() => {
          this.closeEventModal();
        });
      } else {
        this.eventService.createEvent({
          title: val.title!,
          eventType: val.eventType!,
          location: val.location!,
          startDate: val.startDate!,
          endDate: val.endDate!,
          capacity: Number(val.capacity),
          price: Number(val.price),
          imageUrl: val.imageUrl!,
          description: val.description!,
          status: 'UPCOMING',
          organizer: organizerMock
        }).subscribe(() => {
          this.closeEventModal();
        });
      }
    }
  }

  deleteEvent(eventId: number) {
    this.eventService.deleteEvent(eventId).subscribe();
  }

  viewEventAttendees(event: Event) {
    this.selectedEventForAttendees.set(event);
    this.registrationService.getRegistrationsByEvent(event.eventId).subscribe(list => {
      this.eventRegistrations.set(list);
    });
  }

  closeAttendeesDrawer() {
    this.selectedEventForAttendees.set(null);
  }
}
