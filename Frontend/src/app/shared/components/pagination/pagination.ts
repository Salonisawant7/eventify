import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-pagination',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (totalPages() > 1) {
      <div class="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-4 mt-6">
        <p class="text-xs text-slate-500">
          Showing <span class="font-bold text-slate-900 dark:text-white">{{ (currentPage() - 1) * pageSize() + 1 }}</span>
          to <span class="font-bold text-slate-900 dark:text-white">{{ Math.min(currentPage() * pageSize(), totalItems()) }}</span>
          of <span class="font-bold text-slate-900 dark:text-white">{{ totalItems() }}</span> events
        </p>

        <div class="flex items-center gap-1">
          <button
            (click)="pageChange.emit(currentPage() - 1)"
            [disabled]="currentPage() <= 1"
            class="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Previous page"
          >
            <mat-icon class="text-sm">chevron_left</mat-icon>
          </button>

          @for (p of pages(); track p) {
            <button
              (click)="pageChange.emit(p)"
              class="w-8 h-8 rounded-xl text-xs font-bold transition-all"
              [class.bg-blue-600]="p === currentPage()"
              [class.text-white]="p === currentPage()"
              [class.text-slate-600]="p !== currentPage()"
              [class.hover:bg-slate-100]="p !== currentPage()"
            >
              {{ p }}
            </button>
          }

          <button
            (click)="pageChange.emit(currentPage() + 1)"
            [disabled]="currentPage() >= totalPages()"
            class="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Next page"
          >
            <mat-icon class="text-sm">chevron_right</mat-icon>
          </button>
        </div>
      </div>
    }
  `
})
export class PaginationComponent {
  currentPage = input.required<number>();
  totalItems = input.required<number>();
  pageSize = input<number>(6);
  pageChange = output<number>();

  Math = Math;

  totalPages(): number {
    return Math.ceil(this.totalItems() / this.pageSize());
  }

  pages(): number[] {
    const total = this.totalPages();
    const arr: number[] = [];
    for (let i = 1; i <= total; i++) {
      arr.push(i);
    }
    return arr;
  }
}
