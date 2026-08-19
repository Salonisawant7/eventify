import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-toast',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="fixed top-4 right-4 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4">
      @for (t of toastService.toasts(); track t.id) {
        <div
          class="pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-lg border text-sm transition-all duration-300 animate-slide-in"
          [class.bg-emerald-50]="t.type === 'success'"
          [class.border-emerald-200]="t.type === 'success'"
          [class.text-emerald-900]="t.type === 'success'"
          [class.bg-rose-50]="t.type === 'error'"
          [class.border-rose-200]="t.type === 'error'"
          [class.text-rose-900]="t.type === 'error'"
          [class.bg-sky-50]="t.type === 'info'"
          [class.border-sky-200]="t.type === 'info'"
          [class.text-sky-900]="t.type === 'info'"
          [class.bg-amber-50]="t.type === 'warning'"
          [class.border-amber-200]="t.type === 'warning'"
          [class.text-amber-900]="t.type === 'warning'"
        >
          <div class="shrink-0 mt-0.5">
            @if (t.type === 'success') {
              <mat-icon class="text-emerald-600 text-xl">check_circle</mat-icon>
            }
            @if (t.type === 'error') {
              <mat-icon class="text-rose-600 text-xl">error</mat-icon>
            }
            @if (t.type === 'info') {
              <mat-icon class="text-sky-600 text-xl">info</mat-icon>
            }
            @if (t.type === 'warning') {
              <mat-icon class="text-amber-600 text-xl">warning</mat-icon>
            }
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="font-semibold leading-snug">{{ t.title }}</h4>
            <p class="text-xs opacity-90 mt-0.5 leading-relaxed">{{ t.message }}</p>
          </div>
          <button
            (click)="toastService.remove(t.id)"
            class="shrink-0 opacity-60 hover:opacity-100 transition-opacity p-0.5 rounded-lg"
            aria-label="Close toast"
          >
            <mat-icon class="text-lg">close</mat-icon>
          </button>
        </div>
      }
    </div>
  `,
  styles: [`
    @keyframes slideIn {
      from { transform: translateY(-10px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .animate-slide-in {
      animation: slideIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
  `]
})
export class ToastComponent {
  toastService = inject(ToastService);
}
