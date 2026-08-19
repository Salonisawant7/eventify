import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-[70vh] flex items-center justify-center px-4 text-center">
      <div class="max-w-md space-y-4">
        <div class="w-16 h-16 rounded-3xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
          <mat-icon class="text-3xl">sentiment_dissatisfied</mat-icon>
        </div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white">404 - Page Not Found</h1>
        <p class="text-xs text-slate-500">The page or event resource you are looking for doesn't exist or has been moved.</p>
        <a routerLink="/" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-md">
          <mat-icon class="text-sm">home</mat-icon>
          <span>Return Home</span>
        </a>
      </div>
    </div>
  `
})
export class NotFoundComponent {}
