import { ChangeDetectionStrategy, Component, inject, signal, computed, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

import { CurrencyPipe } from '@angular/common';
import { EventService } from '../../core/services/event.service';
import { AuthService } from '../../core/services/auth.service';
import { RegistrationService } from '../../core/services/registration.service';
import { ToastService } from '../../core/services/toast.service';
import { EventCardComponent } from '../../shared/components/event-card/event-card';
import { PaginationComponent } from '../../shared/components/pagination/pagination';
import { Event, Attendee } from '../../core/models';

@Component({
  selector: 'app-events',
  imports: [CurrencyPipe, ReactiveFormsModule, MatIconModule, EventCardComponent, PaginationComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <!-- Page Header Banner -->
      <div class="bg-slate-900 text-white rounded-3xl p-8 lg:p-12 relative overflow-hidden border border-slate-800 shadow-xl">
        <div class="max-w-2xl space-y-3 relative z-10">
          <span class="text-xs font-bold uppercase tracking-widest text-blue-400">Directory Calendar</span>
          <h1 class="text-3xl sm:text-4xl font-black">Find Your Next Big Tech Event</h1>
          <p class="text-xs sm:text-sm text-slate-300">Explore upcoming conferences, workshops, hackathons, and executive roundtables.</p>
        </div>
      </div>

      <!-- Search & Filters Toolbar -->
      <div class="glass-card rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          <!-- Search input -->
          <div class="md:col-span-2 relative flex items-center">
            <mat-icon class="absolute left-3.5 text-slate-400">search</mat-icon>
            <input
              type="text"
              [formControl]="filterForm.controls.query"
              placeholder="Search by title, location, description..."
              class="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white placeholder-slate-400 text-xs rounded-xl pl-10 pr-4 py-3 border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
            />
          </div>

          <!-- Category filter dropdown -->
          <div>
            <select
              [formControl]="filterForm.controls.type"
              class="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white text-xs rounded-xl px-3.5 py-3 border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All Categories</option>
              <option value="Technology">Technology & AI</option>
              <option value="Design">Product Design</option>
              <option value="Workshop">Workshops</option>
              <option value="Business">Business & VC</option>
              <option value="Entertainment">Entertainment</option>
            </select>
          </div>

          <!-- Price filter dropdown -->
          <div>
            <select
              [formControl]="filterForm.controls.maxPrice"
              class="w-full bg-slate-50 dark:bg-slate-700/50 text-slate-900 dark:text-white text-xs rounded-xl px-3.5 py-3 border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
            >
              <option value="9999">Any Ticket Price</option>
              <option value="0">Free Events Only</option>
              <option value="100">Under $100</option>
              <option value="200">Under $200</option>
            </select>
          </div>

        </div>

        <!-- Sorting & Results Summary Bar -->
        <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-700 text-xs text-slate-500">
          <div>
            Found <span class="font-bold text-slate-900 dark:text-white">{{ filteredEvents().length }}</span> matching events
          </div>

          <div class="flex items-center gap-2">
            <span class="font-semibold text-slate-400">Sort by:</span>
            <select
              [formControl]="filterForm.controls.sortBy"
              class="bg-transparent text-slate-700 dark:text-slate-200 font-bold focus:outline-none cursor-pointer"
            >
              <option value="DATE_SOONEST">Date (Soonest First)</option>
              <option value="PRICE_LOW">Price (Low to High)</option>
              <option value="PRICE_HIGH">Price (High to Low)</option>
              <option value="TITLE_AZ">Title (A-Z)</option>
            </select>

            <button (click)="resetFilters()" class="text-blue-600 hover:underline font-semibold ml-2">
              Reset
            </button>
          </div>
        </div>

      </div>

      <!-- Events Grid View -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (event of paginatedEvents(); track event.eventId) {
          <app-event-card [event]="event" (registerClick)="openQuickRegister(event)"></app-event-card>
        } @empty {
          <div class="col-span-full py-16 text-center space-y-3 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
            <mat-icon class="text-4xl text-slate-400">event_busy</mat-icon>
            <h3 class="text-base font-bold text-slate-900 dark:text-white">No events match your search criteria</h3>
            <p class="text-xs text-slate-500">Try adjusting your filters or search terms.</p>
            <button (click)="resetFilters()" class="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold">
              Reset All Filters
            </button>
          </div>
        }
      </div>

      <!-- Pagination Control -->
      <app-pagination
        [currentPage]="currentPage()"
        [totalItems]="filteredEvents().length"
        [pageSize]="pageSize"
        (pageChange)="onPageChange($event)"
      ></app-pagination>

      <!-- REGISTRATION MODAL -->
      @if (selectedEventForQuickReg()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5">
            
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
                <span class="text-slate-500">Attendee</span>
                <span class="font-bold text-slate-900 dark:text-white">{{ currentUser()?.name }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-slate-500">Email</span>
                <span class="font-bold text-slate-900 dark:text-white">{{ currentUser()?.email }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-slate-500">Price</span>
                <span class="font-bold text-emerald-600 text-sm">
                  @if (selectedEventForQuickReg()?.price === 0) { FREE } @else { {{ selectedEventForQuickReg()?.price | currency:'USD' }} }
                </span>
              </div>
            </div>

            <div class="flex gap-2 justify-end pt-2">
              <button (click)="closeQuickRegister()" class="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600">
                Cancel
              </button>
              <button (click)="confirmQuickRegister()" class="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700">
                Confirm Registration
              </button>
            </div>

          </div>
        </div>
      }

    </div>
  `
})
export class EventsComponent implements OnInit {
  private eventService = inject(EventService);
  private authService = inject(AuthService);
  private registrationService = inject(RegistrationService);
  private toast = inject(ToastService);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);

  pageSize = 6;
  currentPage = signal(1);

  currentUser = this.authService.currentUser;
  selectedEventForQuickReg = signal<Event | null>(null);

  filterForm = this.fb.group({
    query: [''],
    type: ['ALL'],
    maxPrice: ['9999'],
    sortBy: ['DATE_SOONEST']
  });

  allEvents = this.eventService.eventsList;

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['type']) {
        this.filterForm.patchValue({ type: params['type'] });
      }
      if (params['q']) {
        this.filterForm.patchValue({ query: params['q'] });
      }
    });

    this.eventService.getAllEvents().subscribe();
  }

  filteredEvents = computed(() => {
    const list = this.allEvents();
    const query = (this.filterForm.value.query || '').toLowerCase().trim();
    const type = this.filterForm.value.type || 'ALL';
    const maxPrice = Number(this.filterForm.value.maxPrice || 9999);
    const sortBy = this.filterForm.value.sortBy || 'DATE_SOONEST';

    let res = list.filter(e => {
      const matchQ = !query || e.title.toLowerCase().includes(query) || e.location.toLowerCase().includes(query) || e.description.toLowerCase().includes(query);
      const matchT = type === 'ALL' || e.eventType.toLowerCase() === type.toLowerCase();
      const matchP = e.price <= maxPrice;
      return matchQ && matchT && matchP;
    });

    if (sortBy === 'PRICE_LOW') {
      res = [...res].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'PRICE_HIGH') {
      res = [...res].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'TITLE_AZ') {
      res = [...res].sort((a, b) => a.title.localeCompare(b.title));
    } else {
      res = [...res].sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
    }

    return res;
  });

  paginatedEvents = computed(() => {
    const page = this.currentPage();
    const start = (page - 1) * this.pageSize;
    return this.filteredEvents().slice(start, start + this.pageSize);
  });

  onPageChange(p: number) {
    this.currentPage.set(p);
  }

  resetFilters() {
    this.filterForm.reset({
      query: '',
      type: 'ALL',
      maxPrice: '9999',
      sortBy: 'DATE_SOONEST'
    });
    this.currentPage.set(1);
  }

  openQuickRegister(event: Event) {
    if (!this.authService.isLoggedIn()) {
      this.toast.info('Sign In Required', 'Please log in to register.');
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
      });
    }
  }
}
