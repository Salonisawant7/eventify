import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          <!-- Column 1: Brand & Mission -->
          <div class="lg:col-span-2 space-y-4">
            <a routerLink="/" class="flex items-center gap-2.5">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                <mat-icon class="text-2xl">event_available</mat-icon>
              </div>
              <span class="text-2xl font-black text-white tracking-tight">
                Event<span class="text-blue-500">ify</span>
              </span>
            </a>
            <p class="text-xs leading-relaxed text-slate-400 max-w-sm">
              Eventify is the all-in-one event management platform powering modern conferences, workshops, hackathons, and corporate summits. Connecting organizers with passionate attendees worldwide.
            </p>
            <div class="flex items-center gap-3 pt-2">
              <a href="https://github.com" target="_blank" rel="noopener" class="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center text-slate-400 transition-colors">
                <mat-icon class="text-sm">code</mat-icon>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener" class="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center text-slate-400 transition-colors">
                <mat-icon class="text-sm">public</mat-icon>
              </a>
              <a href="mailto:support@eventify.com" class="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center text-slate-400 transition-colors">
                <mat-icon class="text-sm">mail</mat-icon>
              </a>
            </div>
          </div>

          <!-- Column 2: Quick Links -->
          <div class="space-y-3">
            <h4 class="text-xs font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul class="space-y-2 text-xs font-medium text-slate-400">
              <li><a routerLink="/" class="hover:text-blue-400 transition-colors">Home Page</a></li>
              <li><a routerLink="/events" class="hover:text-blue-400 transition-colors">Browse All Events</a></li>
              <li><a routerLink="/about" class="hover:text-blue-400 transition-colors">About Platform</a></li>
              <li><a routerLink="/contact" class="hover:text-blue-400 transition-colors">Contact Support</a></li>
              <li><a routerLink="/register" class="hover:text-blue-400 transition-colors">Become an Organizer</a></li>
            </ul>
          </div>

          <!-- Column 3: Event Categories -->
          <div class="space-y-3">
            <h4 class="text-xs font-bold text-white uppercase tracking-wider">Event Categories</h4>
            <ul class="space-y-2 text-xs font-medium text-slate-400">
              <li><a routerLink="/events" [queryParams]="{ type: 'Technology' }" class="hover:text-teal-400 transition-colors">Technology & AI</a></li>
              <li><a routerLink="/events" [queryParams]="{ type: 'Design' }" class="hover:text-teal-400 transition-colors">UX & Product Design</a></li>
              <li><a routerLink="/events" [queryParams]="{ type: 'Workshop' }" class="hover:text-teal-400 transition-colors">Developer Workshops</a></li>
              <li><a routerLink="/events" [queryParams]="{ type: 'Business' }" class="hover:text-teal-400 transition-colors">Business & VC Expo</a></li>
              <li><a routerLink="/events" [queryParams]="{ type: 'Entertainment' }" class="hover:text-teal-400 transition-colors">Music & Digital Arts</a></li>
            </ul>
          </div>

          <!-- Column 4: Newsletter -->
          <div class="space-y-3">
            <h4 class="text-xs font-bold text-white uppercase tracking-wider">Stay Informed</h4>
            <p class="text-xs text-slate-400">Subscribe for early access tickets, speaker announcements, and exclusive discount codes.</p>
            <form [formGroup]="newsletterForm" (ngSubmit)="subscribe()" class="space-y-2">
              <div class="relative">
                <input
                  type="email"
                  formControlName="email"
                  placeholder="Enter your email..."
                  class="w-full bg-slate-800 text-white placeholder-slate-500 text-xs rounded-xl px-3.5 py-2.5 border border-slate-700 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                [disabled]="newsletterForm.invalid || isSubscribed()"
                class="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow-sm shadow-blue-500/20"
              >
                {{ isSubscribed() ? 'Subscribed ✓' : 'Subscribe Newsletter' }}
              </button>
            </form>
          </div>

        </div>

        <!-- Bottom Footer Bar -->
        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Eventify Inc. Powered by Angular 21 & Spring Boot REST Services.</p>
          <div class="flex items-center gap-6">
            <a routerLink="/about" class="hover:text-slate-400">Privacy Policy</a>
            <a routerLink="/about" class="hover:text-slate-400">Terms of Service</a>
            <a routerLink="/contact" class="hover:text-slate-400">API Documentation</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);

  isSubscribed = signal(false);

  newsletterForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  subscribe() {
    if (this.newsletterForm.valid) {
      this.isSubscribed.set(true);
      this.toast.success('Subscribed!', 'You are now registered for Eventify event updates.');
      this.newsletterForm.reset();
    }
  }
}
