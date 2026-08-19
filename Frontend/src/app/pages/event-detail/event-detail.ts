import { ChangeDetectionStrategy, Component, inject, signal, computed, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { EventService } from '../../core/services/event.service';
import { AuthService } from '../../core/services/auth.service';
import { RegistrationService } from '../../core/services/registration.service';
import { FeedbackService } from '../../core/services/feedback.service';
import { ToastService } from '../../core/services/toast.service';
import { Event, Feedback, Attendee } from '../../core/models';

@Component({
  selector: 'app-event-detail',
  imports: [RouterLink, DatePipe, CurrencyPipe, ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (event(); as e) {
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        <!-- Breadcrumbs Navigation -->
        <nav class="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <a routerLink="/" class="hover:text-blue-600">Home</a>
          <mat-icon class="text-sm">chevron_right</mat-icon>
          <a routerLink="/events" class="hover:text-blue-600">Events</a>
          <mat-icon class="text-sm">chevron_right</mat-icon>
          <span class="text-slate-900 dark:text-white truncate max-w-xs">{{ e.title }}</span>
        </nav>

        <!-- Main Banner Header -->
        <div class="relative rounded-3xl overflow-hidden h-80 sm:h-96 w-full shadow-2xl bg-slate-900">
          <img
            [src]="e.imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'"
            [alt]="e.title"
            class="w-full h-full object-cover opacity-60"
            referrerpolicy="no-referrer"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-6 sm:p-10 flex flex-col justify-end gap-3 text-white">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-600 text-white">
                {{ e.eventType }}
              </span>
              <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500 text-white">
                {{ e.status }}
              </span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-black max-w-3xl leading-tight font-sans">
              {{ e.title }}
            </h1>
          </div>
        </div>

        <!-- Content Split Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <!-- Left Column: Details & Reviews -->
          <div class="lg:col-span-2 space-y-8">
            
            <!-- Description Card -->
            <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
              <h2 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <mat-icon class="text-blue-600">description</mat-icon>
                <span>About This Event</span>
              </h2>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {{ e.description }}
              </p>
            </div>

            <!-- Schedule & Location Details -->
            <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
              <h2 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <mat-icon class="text-teal-600">place</mat-icon>
                <span>Venue & Schedule</span>
              </h2>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 space-y-1">
                  <span class="text-slate-400 font-semibold block">Date & Time</span>
                  <p class="font-bold text-slate-900 dark:text-white">
                    {{ e.startDate | date:'fullDate' }}
                  </p>
                  <p class="text-slate-500">
                    {{ e.startDate | date:'shortTime' }} - {{ e.endDate | date:'shortTime' }}
                  </p>
                </div>

                <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 space-y-1">
                  <span class="text-slate-400 font-semibold block">Location</span>
                  <p class="font-bold text-slate-900 dark:text-white">{{ e.location }}</p>
                  <span class="text-blue-600 hover:underline cursor-pointer">Open in Maps</span>
                </div>
              </div>
            </div>

            <!-- Feedback & Reviews Section -->
            <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-6">
              <div class="flex items-center justify-between">
                <div>
                  <h2 class="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <mat-icon class="text-amber-500">star</mat-icon>
                    <span>Attendee Reviews ({{ feedbacks().length }})</span>
                  </h2>
                  <p class="text-xs text-slate-400">Verified attendee ratings & feedback.</p>
                </div>

                <button
                  (click)="openFeedbackModal()"
                  class="px-4 py-2 rounded-xl text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 transition-colors"
                >
                  Write Review
                </button>
              </div>

              <div class="space-y-4 divide-y divide-slate-100 dark:divide-slate-700">
                @for (fb of feedbacks(); track fb.feedbackId) {
                  <div class="pt-4 first:pt-0 space-y-2">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-7 h-7 rounded-full bg-blue-100 text-blue-800 text-xs font-bold flex items-center justify-center">
                          {{ fb.attendee.name.charAt(0) }}
                        </div>
                        <span class="text-xs font-bold text-slate-900 dark:text-white">{{ fb.attendee.name }}</span>
                      </div>
                      <span class="text-[10px] text-slate-400">{{ fb.submittedAt | date:'mediumDate' }}</span>
                    </div>

                    <div class="flex items-center text-amber-400 gap-0.5">
                      @for (s of [1,2,3,4,5]; track s) {
                        <mat-icon class="text-xs">{{ s <= fb.rating ? 'star' : 'star_border' }}</mat-icon>
                      }
                    </div>

                    <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{{ fb.reviewText }}</p>
                  </div>
                } @empty {
                  <p class="text-xs text-slate-400 py-4 text-center">No reviews submitted yet. Be the first to leave feedback!</p>
                }
              </div>
            </div>

          </div>

          <!-- Right Column: Ticket Checkout Widget & Organizer Card -->
          <div class="space-y-6">
            
            <!-- Registration Sticky Card -->
            <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700 shadow-lg space-y-6 sticky top-20">
              
              <div class="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
                <span class="text-xs text-slate-400 font-semibold">Pass Pricing</span>
                <span class="text-2xl font-black text-slate-900 dark:text-white">
                  @if (e.price === 0) {
                    <span class="text-emerald-500">FREE</span>
                  } @else {
                    {{ e.price | currency:'USD' }}
                  }
                </span>
              </div>

              <!-- Seats availability gauge -->
              <div class="space-y-1.5">
                <div class="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>Capacity</span>
                  <span>{{ availableSeats() }} seats left</span>
                </div>
                <div class="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div class="h-full bg-blue-600 rounded-full" [style.width.%]="occupancyPercent()"></div>
                </div>
              </div>

              <!-- Register Action -->
              <button
                (click)="registerPass()"
                [disabled]="availableSeats() <= 0"
                class="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white text-xs font-bold transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
              >
                <mat-icon class="text-base">confirmation_number</mat-icon>
                <span>Reserve Ticket Now</span>
              </button>

              <div class="text-[11px] text-slate-400 text-center space-y-1">
                <p>✓ Instant ticket QR code generation</p>
                <p>✓ Basic Auth & Spring Boot REST synced</p>
              </div>

            </div>

            <!-- Organizer Info Card -->
            <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
              <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">Organized By</h3>
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-teal-500 to-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-md">
                  {{ e.organizer.name.charAt(0) }}
                </div>
                <div>
                  <h4 class="text-xs font-bold text-slate-900 dark:text-white">{{ e.organizer.organizationName || e.organizer.name }}</h4>
                  <p class="text-[11px] text-slate-400">{{ e.organizer.email }}</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        <!-- WRITE FEEDBACK MODAL -->
        @if (isFeedbackModalOpen()) {
          <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
            <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4">
              <div class="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white">Leave Event Feedback</h3>
                <button (click)="closeFeedbackModal()" class="text-slate-400 hover:text-slate-600">
                  <mat-icon>close</mat-icon>
                </button>
              </div>

              <form [formGroup]="feedbackForm" (ngSubmit)="submitFeedback()" class="space-y-4">
                <div>
                  <span class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Rating</span>
                  <div class="flex gap-2">
                    @for (r of [1,2,3,4,5]; track r) {
                      <button
                        type="button"
                        (click)="setRating(r)"
                        class="p-2 rounded-xl border text-amber-400 transition-all"
                        [class.bg-amber-50]="selectedRating() >= r"
                        [class.border-amber-300]="selectedRating() >= r"
                      >
                        <mat-icon class="text-xl">{{ selectedRating() >= r ? 'star' : 'star_border' }}</mat-icon>
                      </button>
                    }
                  </div>
                </div>

                <div>
                  <label for="review-text" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Your Review</label>
                  <textarea
                    id="review-text"
                    formControlName="reviewText"
                    rows="3"
                    placeholder="Share your experience..."
                    class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
                  ></textarea>
                </div>

                <div class="flex justify-end gap-2 pt-2">
                  <button type="button" (click)="closeFeedbackModal()" class="px-4 py-2 text-xs text-slate-600">Cancel</button>
                  <button type="submit" [disabled]="feedbackForm.invalid" class="px-5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700">
                    Submit Feedback
                  </button>
                </div>
              </form>
            </div>
          </div>
        }

      </div>
    } @else {
      <div class="max-w-xl mx-auto text-center py-24 space-y-4">
        <mat-icon class="text-5xl text-slate-400">error_outline</mat-icon>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white">Event Not Found</h2>
        <a routerLink="/events" class="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold">Back to Events</a>
      </div>
    }
  `
})
export class EventDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private eventService = inject(EventService);
  private authService = inject(AuthService);
  private registrationService = inject(RegistrationService);
  private feedbackService = inject(FeedbackService);
  private toast = inject(ToastService);
  private fb = inject(FormBuilder);

  event = signal<Event | null>(null);
  feedbacks = signal<Feedback[]>([]);

  currentUser = this.authService.currentUser;
  isFeedbackModalOpen = signal(false);
  selectedRating = signal(5);

  feedbackForm = this.fb.group({
    reviewText: ['', [Validators.required, Validators.minLength(5)]]
  });

  availableSeats = computed(() => {
    const ev = this.event();
    if (!ev) return 0;
    return Math.max(0, ev.capacity - (ev.registeredCount || 0));
  });

  occupancyPercent = computed(() => {
    const ev = this.event();
    if (!ev) return 0;
    return Math.min(100, Math.round(((ev.registeredCount || 0) / ev.capacity) * 100));
  });

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      if (id) {
        this.eventService.getEventById(id).subscribe(e => {
          if (e) {
            this.event.set(e);
            this.loadFeedbacks(e.eventId);
          }
        });
      }
    });
  }

  loadFeedbacks(eventId: number) {
    this.feedbackService.getEventFeedbacks(eventId).subscribe(list => {
      this.feedbacks.set(list);
    });
  }

  registerPass() {
    const ev = this.event();
    const usr = this.currentUser();

    if (!usr) {
      this.toast.info('Authentication Required', 'Please log in to register.');
      return;
    }

    if (ev) {
      const mockAttendee: Attendee = {
        attendeeId: usr.id,
        name: usr.name,
        email: usr.email,
        phone: '+1 555-0192',
        accountStatus: 'ACTIVE',
        createdAt: new Date().toISOString()
      };

      this.registrationService.registerForEvent(ev, mockAttendee).subscribe(() => {
        // Refresh registered count
        this.eventService.getEventById(ev.eventId).subscribe(updated => {
          if (updated) this.event.set(updated);
        });
      });
    }
  }

  openFeedbackModal() {
    if (!this.authService.isLoggedIn()) {
      this.toast.info('Sign In Required', 'Please log in to leave feedback.');
      return;
    }
    this.isFeedbackModalOpen.set(true);
  }

  closeFeedbackModal() {
    this.isFeedbackModalOpen.set(false);
  }

  setRating(r: number) {
    this.selectedRating.set(r);
  }

  submitFeedback() {
    const ev = this.event();
    const usr = this.currentUser();

    if (this.feedbackForm.valid && ev && usr) {
      const mockAttendee: Attendee = {
        attendeeId: usr.id,
        name: usr.name,
        email: usr.email,
        phone: '+1 555-0192',
        accountStatus: 'ACTIVE',
        createdAt: new Date().toISOString()
      };

      this.feedbackService.submitFeedback(
        ev,
        mockAttendee,
        this.selectedRating(),
        this.feedbackForm.value.reviewText!
      ).subscribe(() => {
        this.closeFeedbackModal();
        this.loadFeedbacks(ev.eventId);
        this.feedbackForm.reset();
      });
    }
  }
}
