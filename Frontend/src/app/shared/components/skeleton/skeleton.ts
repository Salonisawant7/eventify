import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      @for (i of countArray(); track $index) {
        <div class="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 p-4 space-y-4 animate-pulse">
          <div class="h-44 bg-slate-200 dark:bg-slate-700 rounded-xl w-full"></div>
          <div class="space-y-2">
            <div class="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
            <div class="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
            <div class="h-3 bg-slate-200 dark:bg-slate-700 rounded w-2/3"></div>
          </div>
          <div class="h-10 bg-slate-200 dark:bg-slate-700 rounded-xl w-full mt-4"></div>
        </div>
      }
    </div>
  `
})
export class SkeletonComponent {
  count = input<number>(6);

  countArray(): number[] {
    return Array(this.count()).fill(0);
  }
}
