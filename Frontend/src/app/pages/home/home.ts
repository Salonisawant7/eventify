import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { EventService } from '../../core/services/event.service';
import { AuthService } from '../../core/services/auth.service';
import { RegistrationService } from '../../core/services/registration.service';
import { ToastService } from '../../core/services/toast.service';
import { EventCardComponent } from '../../shared/components/event-card/event-card';
import { Event, Attendee } from '../../core/models';

@Component({
  selector: 'app-home',
  imports: [RouterLink, DatePipe, CurrencyPipe, ReactiveFormsModule, MatIconModule, EventCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-16 pb-16">
      
      <!-- HERO SECTION -->
      <section class="relative bg-slate-900 text-white overflow-hidden py-20 lg:py-28 rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-4 border border-slate-800 shadow-2xl">
        <!-- Background Gradient Glows -->
        <div class="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-24 -right-24 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative max-w-5xl mx-auto px-6 text-center space-y-8">
          
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
            <mat-icon class="text-sm">auto_awesome</mat-icon>
            <span>Next-Gen Event Management Platform</span>
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto font-sans">
            Discover & Host Unforgettable <span class="bg-gradient-to-r from-blue-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">Tech & Corporate Events</span>
          </h1>

          <p class="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Eventify connects ambitious professionals, founders, and creators with world-class conferences, developer workshops, and networking summits.
          </p>

          <!-- Hero Search Box -->
          <div class="max-w-2xl mx-auto bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20 shadow-xl flex flex-col sm:flex-row items-center gap-2">
            <div class="flex-1 flex items-center gap-2 px-3 w-full">
              <mat-icon class="text-slate-400">search</mat-icon>
              <input
                type="text"
                [formControl]="searchControl"
                placeholder="Search events, topics, or locations..."
                class="w-full bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none py-2"
                (keyup.enter)="onHeroSearch()"
              />
            </div>
            <button
              (click)="onHeroSearch()"
              class="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-500 hover:to-teal-400 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Explore Events</span>
              <mat-icon class="text-sm">east</mat-icon>
            </button>
          </div>

          <!-- Quick Stat Chips -->
          <div class="pt-6 flex flex-wrap items-center justify-center gap-8 text-slate-400 text-xs font-semibold">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>2,500+ Active Events</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-blue-400"></span>
              <span>120k+ Confirmed Attendees</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-amber-400"></span>
              <span>99.8% Satisfaction Rate</span>
            </div>
          </div>

        </div>
      </section>

      <!-- POPULAR CATEGORIES -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Browse Categories</span>
            <h2 class="text-2xl font-black text-slate-900 dark:text-white mt-1">Explore by Industry</h2>
          </div>
          <a routerLink="/events" class="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">
            <span>View All Categories</span>
            <mat-icon class="text-sm">arrow_forward</mat-icon>
          </a>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          @for (cat of categories; track cat.type) {
            <a
              [routerLink]="['/events']"
              [queryParams]="{ type: cat.type }"
              class="p-5 rounded-2xl glass-card hover:border-blue-500 hover:shadow-lg transition-all group text-left"
            >
              <div class="w-10 h-10 rounded-xl glass text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <mat-icon class="text-2xl">{{ cat.icon }}</mat-icon>
              </div>
              <h3 class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{{ cat.title }}</h3>
              <p class="text-xs text-slate-400 mt-1">{{ cat.count }} Events</p>
            </a>
          }
        </div>
      </section>

      <!-- UPCOMING EVENTS GRID -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <span class="text-xs font-bold text-teal-600 uppercase tracking-widest">Featured Calendar</span>
            <h2 class="text-2xl font-black text-slate-900 dark:text-white mt-1">Upcoming Conferences & Workshops</h2>
          </div>
          <a routerLink="/events" class="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline">
            <span>View All Events</span>
            <mat-icon class="text-sm">chevron_right</mat-icon>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (event of upcomingEvents(); track event.eventId) {
            <app-event-card [event]="event" (registerClick)="openQuickRegister(event)"></app-event-card>
          }
        </div>
      </section>

      <!-- HOW IT WORKS -->
      <section class="bg-slate-50 dark:bg-slate-800/50 py-16 border-y border-slate-200/80 dark:border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div class="max-w-2xl mx-auto space-y-2">
            <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Seamless Experience</span>
            <h2 class="text-3xl font-black text-slate-900 dark:text-white">How Eventify Works</h2>
            <p class="text-xs text-slate-500">From event discovery to instant ticket generation in 3 simple steps.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="p-6 glass-card rounded-2xl space-y-3 text-left relative">
              <span class="text-4xl font-black text-blue-200/50 dark:text-slate-700 absolute top-4 right-4">01</span>
              <div class="w-12 h-12 rounded-xl glass text-blue-600 flex items-center justify-center">
                <mat-icon class="text-2xl">search</mat-icon>
              </div>
              <h3 class="text-base font-bold text-slate-900 dark:text-white">1. Discover Events</h3>
              <p class="text-xs text-slate-500 leading-relaxed">Search through curated tech summits, design bootcamps, and executive networking sessions.</p>
            </div>

            <div class="p-6 glass-card rounded-2xl space-y-3 text-left relative">
              <span class="text-4xl font-black text-teal-200/50 dark:text-slate-700 absolute top-4 right-4">02</span>
              <div class="w-12 h-12 rounded-xl glass text-teal-600 flex items-center justify-center">
                <mat-icon class="text-2xl">confirmation_number</mat-icon>
              </div>
              <h3 class="text-base font-bold text-slate-900 dark:text-white">2. Reserve Your Seat</h3>
              <p class="text-xs text-slate-500 leading-relaxed">Select your ticket option and instantly confirm your registration with automated QR code pass.</p>
            </div>

            <div class="p-6 glass-card rounded-2xl space-y-3 text-left relative">
              <span class="text-4xl font-black text-amber-200/50 dark:text-slate-700 absolute top-4 right-4">03</span>
              <div class="w-12 h-12 rounded-xl glass text-amber-600 flex items-center justify-center">
                <mat-icon class="text-2xl">groups</mat-icon>
              </div>
              <h3 class="text-base font-bold text-slate-900 dark:text-white">3. Attend & Network</h3>
              <p class="text-xs text-slate-500 leading-relaxed">Check in seamlessly at the venue, connect with industry leaders, and leave verified feedback.</p>
            </div>
          </div>

        </div>
      </section>

      <!-- ORGANIZER CALLOUT BANNER -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-gradient-to-r from-blue-600 to-teal-600 rounded-3xl p-8 lg:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div class="space-y-3 max-w-xl text-center md:text-left">
            <span class="text-xs font-bold uppercase tracking-widest text-teal-200">For Organizers & Companies</span>
            <h2 class="text-2xl sm:text-3xl font-black">Planning an Event? Publish on Eventify Today.</h2>
            <p class="text-xs sm:text-sm text-blue-100 leading-relaxed">
              Access real-time ticket sales analytics, attendee check-in management, automated notification blasts, and Spring Boot REST API synchronization.
            </p>
          </div>
          <div class="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              routerLink="/register"
              class="px-6 py-3 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold transition-all shadow-md text-center"
            >
              Start Organizing Free
            </a>
            <a
              routerLink="/contact"
              class="px-6 py-3 rounded-xl bg-blue-700/50 hover:bg-blue-700 text-white text-xs font-bold transition-all border border-white/20 text-center"
            >
              Request Enterprise Demo
            </a>
          </div>
        </div>
      </section>

      <!-- TESTIMONIALS -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div class="text-center max-w-xl mx-auto space-y-2">
          <span class="text-xs font-bold text-amber-600 uppercase tracking-widest">Community Feedback</span>
          <h2 class="text-2xl font-black text-slate-900 dark:text-white">Loved by Attendees & Hosts</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="p-6 glass-card rounded-2xl space-y-4">
            <div class="flex items-center text-amber-400 gap-1">
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
              "Eventify made organizing our 2,000-person AI conference effortless. Ticket registrations and attendee notifications were flawless."
            </p>
            <div class="flex items-center gap-3 pt-2">
              <div class="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs">SC</div>
              <div>
                <h4 class="text-xs font-bold text-slate-900 dark:text-white">Sarah Connor</h4>
                <p class="text-[10px] text-slate-400">Head of Events, TechSummits</p>
              </div>
            </div>
          </div>

          <div class="p-6 glass-card rounded-2xl space-y-4">
            <div class="flex items-center text-amber-400 gap-1">
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
              "As an attendee, discovering workshops and getting digital ticket QR codes right on my phone is super smooth. Highly recommended!"
            </p>
            <div class="flex items-center gap-3 pt-2">
              <div class="w-8 h-8 rounded-full bg-teal-100 text-teal-700 font-bold flex items-center justify-center text-xs">AJ</div>
              <div>
                <h4 class="text-xs font-bold text-slate-900 dark:text-white">Alex Johnson</h4>
                <p class="text-[10px] text-slate-400">Senior Java Developer</p>
              </div>
            </div>
          </div>

          <div class="p-6 glass-card rounded-2xl space-y-4">
            <div class="flex items-center text-amber-400 gap-1">
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
              <mat-icon class="text-sm">star</mat-icon>
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
              "The clean UI, reactive dashboard statistics, and instant error handling make this the best event management platform we've used."
            </p>
            <div class="flex items-center gap-3 pt-2">
              <div class="w-8 h-8 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center text-xs">MV</div>
              <div>
                <h4 class="text-xs font-bold text-slate-900 dark:text-white">Marcus Vance</h4>
                <p class="text-[10px] text-slate-400">Founder, Design Guild</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- QUICK TICKET MODAL -->
      @if (selectedEventForQuickReg()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5 animate-scale-up">
            
            <div class="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
              <div>
                <span class="text-[10px] font-bold uppercase tracking-wider text-blue-600">Event Pass Confirmation</span>
                <h3 class="text-base font-bold text-slate-900 dark:text-white">{{ selectedEventForQuickReg()?.title }}</h3>
              </div>
              <button (click)="closeQuickRegister()" class="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <mat-icon class="text-xl">close</mat-icon>
              </button>
            </div>

            <div class="space-y-3 text-xs bg-slate-50 dark:bg-slate-700/40 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700">
              <div class="flex items-center justify-between">
                <span class="text-slate-500">Attendee Name</span>
                <span class="font-bold text-slate-900 dark:text-white">{{ currentUser()?.name }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-slate-500">Email Address</span>
                <span class="font-bold text-slate-900 dark:text-white">{{ currentUser()?.email }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-slate-500">Date</span>
                <span class="font-bold text-slate-900 dark:text-white">{{ selectedEventForQuickReg()?.startDate | date:'mediumDate' }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-slate-500">Ticket Price</span>
                <span class="font-bold text-emerald-600 text-sm">
                  @if (selectedEventForQuickReg()?.price === 0) { FREE } @else { {{ selectedEventForQuickReg()?.price | currency:'USD' }} }
                </span>
              </div>
            </div>

            <div class="flex gap-2 justify-end pt-2">
              <button
                (click)="closeQuickRegister()"
                class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300"
              >
                Cancel
              </button>
              <button
                (click)="confirmQuickRegister()"
                class="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 flex items-center gap-1.5"
              >
                <mat-icon class="text-sm">check_circle</mat-icon>
                <span>Confirm & Generate Ticket</span>
              </button>
            </div>

          </div>
        </div>
      }

    </div>
  `
})
export class HomeComponent {
  private eventService = inject(EventService);
  private authService = inject(AuthService);
  private registrationService = inject(RegistrationService);
  private toast = inject(ToastService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  searchControl = this.fb.control('');

  currentUser = this.authService.currentUser;
  upcomingEvents = computed(() => this.eventService.eventsList().slice(0, 6));

  selectedEventForQuickReg = signal<Event | null>(null);

  categories = [
    { type: 'Technology', title: 'Technology & AI', count: 12, icon: 'code' },
    { type: 'Design', title: 'Product & UX', count: 8, icon: 'palette' },
    { type: 'Workshop', title: 'Hands-on Bootcamps', count: 6, icon: 'school' },
    { type: 'Business', title: 'Startups & VC Expo', count: 5, icon: 'trending_up' },
    { type: 'Entertainment', title: 'Arts & Music', count: 7, icon: 'theater_comedy' }
  ];

  onHeroSearch() {
    const q = this.searchControl.value;
    if (q) {
      this.router.navigate(['/events'], { queryParams: { q } });
    } else {
      this.router.navigate(['/events']);
    }
  }

  openQuickRegister(event: Event) {
    if (!this.authService.isLoggedIn()) {
      this.toast.info('Sign In Required', 'Please log in or register to reserve tickets.');
      this.router.navigate(['/login']);
      return;
    }
    this.selectedEventForQuickReg.set(event);
  }

  closeQuickRegister() {
    this.selectedEventForQuickReg.set(null);
  }

  confirmQuickRegister() {
    const ev = this.selectedEventForQuickReg();
    const usr = this.currentUser();

    if (ev && usr) {
      const attendeeMock: Attendee = {
        attendeeId: usr.id,
        name: usr.name,
        email: usr.email,
        phone: '+1 555-0192',
        accountStatus: 'ACTIVE',
        createdAt: new Date().toISOString()
      };

      this.registrationService.registerForEvent(ev, attendeeMock).subscribe(() => {
        this.closeQuickRegister();
        this.router.navigate(['/dashboard/attendee']);
      });
    }
  }
}
