import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-about',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      <!-- Hero Title -->
      <div class="text-center max-w-3xl mx-auto space-y-4">
        <span class="text-xs font-bold uppercase tracking-widest text-blue-600">Enterprise Event Platform</span>
        <h1 class="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Empowering Modern Communities & Tech Summits</h1>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Eventify is engineered as a high-performance Full Stack architecture connecting Spring Boot REST backends with Angular 21 reactive user interfaces.
        </p>
      </div>

      <!-- Core Pillars -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
          <div class="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
            <mat-icon class="text-2xl">rocket_launch</mat-icon>
          </div>
          <h3 class="text-base font-bold text-slate-900 dark:text-white">Mission Driven</h3>
          <p class="text-xs text-slate-500 leading-relaxed">
            Eliminating friction in event ticketing, ticket generation, registration workflows, and organizer management.
          </p>
        </div>

        <div class="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
          <div class="w-12 h-12 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center">
            <mat-icon class="text-2xl">memory</mat-icon>
          </div>
          <h3 class="text-base font-bold text-slate-900 dark:text-white">Full Stack Architecture</h3>
          <p class="text-xs text-slate-500 leading-relaxed">
            Spring Boot REST APIs, Spring Data JPA, Hibernate, MySQL, Basic Authentication, and Angular Signals.
          </p>
        </div>

        <div class="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-4">
          <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
            <mat-icon class="text-2xl">security</mat-icon>
          </div>
          <h3 class="text-base font-bold text-slate-900 dark:text-white">Role Security</h3>
          <p class="text-xs text-slate-500 leading-relaxed">
            Strict role-based access control for Attendees, Organizers, and System Administrators with Route Guards.
          </p>
        </div>
      </div>

      <!-- Tech Stack Showcase Grid -->
      <div class="bg-slate-900 text-white p-8 lg:p-12 rounded-3xl border border-slate-800 space-y-8">
        <div class="text-center max-w-xl mx-auto space-y-2">
          <span class="text-xs font-bold text-teal-400 uppercase tracking-widest">Under The Hood</span>
          <h2 class="text-2xl font-black">Powered By Modern Stack</h2>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center text-xs">
          <div class="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
            <span class="font-bold text-blue-400 text-sm block">Angular 21</span>
            <span class="text-slate-400 text-[11px]">Zoneless Signals & RxJS</span>
          </div>
          <div class="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
            <span class="font-bold text-emerald-400 text-sm block">Spring Boot 3</span>
            <span class="text-slate-400 text-[11px]">REST Controller APIs</span>
          </div>
          <div class="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
            <span class="font-bold text-amber-400 text-sm block">Spring Data JPA</span>
            <span class="text-slate-400 text-[11px]">Hibernate & MySQL</span>
          </div>
          <div class="p-4 bg-slate-800/80 rounded-2xl border border-slate-700 space-y-1">
            <span class="font-bold text-purple-400 text-sm block">Tailwind CSS 4</span>
            <span class="text-slate-400 text-[11px]">Responsive UI Components</span>
          </div>
        </div>
      </div>

    </div>
  `
})
export class AboutComponent {}
