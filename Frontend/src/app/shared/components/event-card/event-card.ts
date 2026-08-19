import { ChangeDetectionStrategy, Component, input, output, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Event } from '../../../core/models';

@Component({
  selector: 'app-event-card',
  imports: [RouterLink, DatePipe, CurrencyPipe, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="group glass-card rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden">
      
      <!-- Card Image Header -->
      <div class="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-700">
        <img
          [src]="event().imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80'"
          [alt]="event().title"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerpolicy="no-referrer"
        />
        
        <!-- Category Pill Badge -->
        <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md bg-slate-900/70 text-white border border-white/20">
          {{ event().eventType }}
        </span>

        <!-- Price Tag Badge -->
        <span class="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-black shadow-sm"
              [class.bg-emerald-500]="event().price === 0"
              [class.text-white]="event().price === 0"
              [class.bg-white]="event().price > 0"
              [class.text-slate-900]="event().price > 0">
          @if (event().price === 0) {
            FREE
          } @else {
            {{ event().price | currency:'USD':'symbol':'1.0-0' }}
          }
        </span>
      </div>

      <!-- Card Body Content -->
      <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div class="space-y-2">
          <!-- Title -->
          <h3 class="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
            {{ event().title }}
          </h3>

          <!-- Location -->
          <div class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <mat-icon class="text-base text-blue-500 shrink-0">location_on</mat-icon>
            <span class="truncate">{{ event().location }}</span>
          </div>

          <!-- Date & Time -->
          <div class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <mat-icon class="text-base text-teal-500 shrink-0">event</mat-icon>
            <span>{{ event().startDate | date:'mediumDate' }} at {{ event().startDate | date:'shortTime' }}</span>
          </div>
        </div>

        <!-- Organizer & Seat Capacity Indicator -->
        <div class="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700/60">
          <div class="flex items-center justify-between text-xs">
            <span class="text-slate-400 truncate max-w-[150px]">By {{ event().organizer.organizationName || event().organizer.name }}</span>
            <span class="font-bold text-slate-700 dark:text-slate-200">
              {{ availableSeats() }} seats left
            </span>
          </div>

          <!-- Capacity Bar -->
          <div class="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-500"
              [style.width.%]="occupancyPercentage()"
              [class.bg-emerald-500]="occupancyPercentage() < 70"
              [class.bg-amber-500]="occupancyPercentage() >= 70 && occupancyPercentage() < 90"
              [class.bg-rose-500]="occupancyPercentage() >= 90"
            ></div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="grid grid-cols-2 gap-2 pt-1">
          <a
            [routerLink]="['/events', event().eventId]"
            class="w-full text-center py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1"
          >
            <span>Details</span>
            <mat-icon class="text-xs">arrow_forward</mat-icon>
          </a>
          <button
            (click)="registerClick.emit(event())"
            [disabled]="availableSeats() <= 0"
            class="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white text-xs font-bold transition-all shadow-sm shadow-blue-500/20 flex items-center justify-center gap-1"
          >
            <mat-icon class="text-xs">confirmation_number</mat-icon>
            <span>Register</span>
          </button>
        </div>

      </div>

    </div>
  `
})
export class EventCardComponent {
  event = input.required<Event>();
  registerClick = output<Event>();

  registeredCount = computed(() => this.event().registeredCount || 0);

  availableSeats = computed(() => {
    const total = this.event().capacity;
    const reg = this.registeredCount();
    return Math.max(0, total - reg);
  });

  occupancyPercentage = computed(() => {
    const total = this.event().capacity;
    if (!total) return 0;
    return Math.min(100, Math.round((this.registeredCount() / total) * 100));
  });
}
