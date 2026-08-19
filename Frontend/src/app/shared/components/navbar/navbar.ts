import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { ThemeService } from '../../../core/services/theme.service';
import { MatIconModule } from '@angular/material/icon';
import { UserType } from '../../../core/models';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, DatePipe, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-40 w-full bg-[#0A101D] border-b border-slate-800/80 text-white shadow-lg transition-colors">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        <!-- Left: Brand Logo & Navigation Links -->
        <div class="flex items-center gap-8">
          <!-- Brand Logo -->
          <a routerLink="/" class="flex items-center gap-3 group shrink-0">
            <div class="w-10 h-10 rounded-2xl bg-[#0D192B] border border-teal-500/60 flex items-center justify-center text-teal-400 shadow-[0_0_12px_rgba(20,184,166,0.25)] group-hover:scale-105 transition-transform duration-200">
              <mat-icon class="text-xl">calendar_today</mat-icon>
            </div>
            <span class="text-2xl font-black tracking-tight font-sans flex items-center">
              <span class="text-blue-500">Event</span><span class="text-white">ify</span>
            </span>
          </a>

          <!-- Desktop Navigation Links -->
          <nav class="hidden md:flex items-center gap-1">
            <a
              routerLink="/"
              routerLinkActive="bg-[#172554] text-blue-400 font-semibold shadow-sm"
              [routerLinkActiveOptions]="{ exact: true }"
              class="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-white rounded-xl transition-all"
            >
              Home
            </a>
            <a
              routerLink="/events"
              routerLinkActive="bg-[#172554] text-blue-400 font-semibold shadow-sm"
              class="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-white rounded-xl transition-all"
            >
              Explore Events
            </a>
            <a
              routerLink="/about"
              routerLinkActive="bg-[#172554] text-blue-400 font-semibold shadow-sm"
              class="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-white rounded-xl transition-all"
            >
              About
            </a>
            <a
              routerLink="/contact"
              routerLinkActive="bg-[#172554] text-blue-400 font-semibold shadow-sm"
              class="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-white rounded-xl transition-all"
            >
              Contact
            </a>
          </nav>
        </div>

        <!-- Right: Controls & Profile -->
        <div class="flex items-center gap-3">

          <!-- Mock Mode Button -->
          <button
            (click)="openApiModal()"
            class="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:bg-slate-800 text-xs font-semibold transition-all cursor-pointer shadow-sm"
            title="REST API Backend Integration Info"
          >
            <mat-icon class="text-base text-blue-400">database</mat-icon>
            <span>Mock Mode</span>
          </button>

          <!-- Role Test Switcher Dropdown Pill -->
          <div class="relative">
            <button
              (click)="toggleRoleMenu()"
              class="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-600/60 bg-[#172554]/70 text-blue-200 text-xs font-semibold hover:bg-[#172554] transition-all cursor-pointer shadow-sm"
              title="Switch Active User Role"
            >
              <mat-icon class="text-base text-blue-400">person_outline</mat-icon>
              <span>Role: {{ user() ? user()?.role : 'Guest View' }}</span>
              <mat-icon class="text-base text-blue-300">expand_more</mat-icon>
            </button>

            @if (isRoleMenuOpen()) {
              <div class="absolute right-0 mt-2 w-52 bg-[#0F172A] rounded-2xl shadow-2xl border border-slate-700 py-2 z-50 text-white">
                <div class="px-3 py-1.5 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400">
                  Select User Role
                </div>
                <button
                  (click)="selectRole('ATTENDEE')"
                  class="w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-slate-800/80 transition-colors"
                >
                  <span class="font-medium text-slate-200">Attendee</span>
                  <span class="text-[10px] bg-blue-950 text-blue-400 border border-blue-800 px-1.5 py-0.5 rounded font-bold">User</span>
                </button>
                <button
                  (click)="selectRole('ORGANIZER')"
                  class="w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-slate-800/80 transition-colors"
                >
                  <span class="font-medium text-slate-200">Organizer</span>
                  <span class="text-[10px] bg-teal-950 text-teal-400 border border-teal-800 px-1.5 py-0.5 rounded font-bold">Host</span>
                </button>
                <button
                  (click)="selectRole('ADMIN')"
                  class="w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-slate-800/80 transition-colors"
                >
                  <span class="font-medium text-slate-200">Super Admin</span>
                  <span class="text-[10px] bg-purple-950 text-purple-400 border border-purple-800 px-1.5 py-0.5 rounded font-bold">Admin</span>
                </button>
                <button
                  (click)="selectGuestRole()"
                  class="w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-slate-800/80 border-t border-slate-800 mt-1 pt-1.5 transition-colors"
                >
                  <span class="font-medium text-slate-200">Guest View</span>
                  <span class="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-bold">Public</span>
                </button>
              </div>
            }
          </div>

          <!-- Notifications Bell -->
          @if (user()) {
            <div class="relative">
              <button
                (click)="toggleNotifications()"
                class="relative p-2 rounded-xl text-slate-300 hover:bg-slate-800/80 transition-colors cursor-pointer"
                aria-label="View notifications"
              >
                <mat-icon class="text-xl">notifications</mat-icon>
                @if (unreadCount() > 0) {
                  <span class="absolute top-1 right-1 min-w-[18px] h-[18px] bg-rose-500 text-white text-[10px] font-black rounded-full flex items-center justify-center px-1 shadow-sm">
                    {{ unreadCount() }}
                  </span>
                }
              </button>

              @if (isNotifOpen()) {
                <div class="absolute right-0 mt-2 w-80 bg-[#0F172A] rounded-2xl shadow-2xl border border-slate-700 p-3.5 z-50 text-white">
                  <div class="flex items-center justify-between pb-2 border-b border-slate-800">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-300">Notifications</h4>
                    <button (click)="markAllRead()" class="text-[11px] font-semibold text-blue-400 hover:underline">
                      Mark all read
                    </button>
                  </div>
                  <div class="max-h-64 overflow-y-auto divide-y divide-slate-800 my-1">
                    @for (n of userNotifs(); track n.notificationId) {
                      <div class="py-2.5 px-1 hover:bg-slate-800/50 rounded-lg transition-colors">
                        <p class="text-xs text-slate-200 leading-snug">{{ n.message }}</p>
                        <span class="text-[10px] text-slate-400 mt-1 block">{{ n.sentAt | date:'shortTime' }}</span>
                      </div>
                    } @empty {
                      <div class="py-6 text-center text-slate-400 text-xs">
                        No new notifications
                      </div>
                    }
                  </div>
                </div>
              }
            </div>
          }

          <!-- Theme Toggle Button (Sun icon) -->
          <button
            (click)="toggleTheme()"
            class="p-2 rounded-xl text-amber-400 hover:bg-slate-800/80 transition-colors cursor-pointer"
            [title]="isDarkMode() ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
            aria-label="Toggle dark/light theme"
          >
            <mat-icon class="text-xl">wb_sunny</mat-icon>
          </button>

          <!-- Sign In & Register Buttons for Guest View OR Profile Avatar & Logout for Logged In User -->
          @if (!user()) {
            <a
              routerLink="/login"
              class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-200 hover:text-white hover:bg-slate-800/80 transition-colors"
            >
              <mat-icon class="text-base text-blue-400">login</mat-icon>
              <span>Sign In</span>
            </a>
            <a
              routerLink="/register"
              class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-sm shadow-blue-500/30 transition-all"
            >
              <mat-icon class="text-base">person_add</mat-icon>
              <span>Register</span>
            </a>
          } @else {
            <!-- Profile Avatar -->
            <a
              [routerLink]="dashboardLink()"
              class="block shrink-0 group ml-1"
              title="View Dashboard"
            >
              <img
                [src]="user()?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'"
                alt="User Avatar"
                class="w-9 h-9 rounded-full ring-2 ring-blue-500/80 object-cover shadow-sm group-hover:scale-105 transition-transform"
              />
            </a>
            <!-- Logout Button -->
            <button
              (click)="logout()"
              class="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800/80 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <mat-icon class="text-xl">logout</mat-icon>
            </button>
          }

          <!-- Mobile Hamburger Toggle -->
          <button
            (click)="toggleMobileMenu()"
            class="md:hidden p-2 rounded-xl text-slate-300 hover:bg-slate-800/80 ml-1"
            aria-label="Toggle navigation menu"
          >
            <mat-icon class="text-2xl">{{ isMobileMenuOpen() ? 'close' : 'menu' }}</mat-icon>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      @if (isMobileMenuOpen()) {
        <div class="md:hidden border-t border-slate-800 bg-[#0A101D] px-4 py-3 space-y-2 text-white animate-fade-in">
          <a
            routerLink="/"
            (click)="closeMobileMenu()"
            class="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            Home
          </a>
          <a
            routerLink="/events"
            (click)="closeMobileMenu()"
            class="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            Explore Events
          </a>
          <a
            routerLink="/about"
            (click)="closeMobileMenu()"
            class="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            About
          </a>
          <a
            routerLink="/contact"
            (click)="closeMobileMenu()"
            class="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800"
          >
            Contact
          </a>
          @if (!user()) {
            <div class="pt-2 border-t border-slate-800 flex items-center gap-2">
              <a
                routerLink="/login"
                (click)="closeMobileMenu()"
                class="flex-1 text-center px-4 py-2 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700"
              >
                Sign In
              </a>
              <a
                routerLink="/register"
                (click)="closeMobileMenu()"
                class="flex-1 text-center px-4 py-2 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500"
              >
                Register
              </a>
            </div>
          } @else {
            <a
              [routerLink]="dashboardLink()"
              (click)="closeMobileMenu()"
              class="block w-full text-center px-4 py-2 mt-2 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500"
            >
              Go to {{ user()?.role }} Dashboard
            </a>
          }
        </div>
      }
      <!-- REST API BACKEND INTEGRATION MODAL -->
      @if (isApiModalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div class="glass-card rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 border border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
              <div class="flex items-center gap-2">
                <div class="p-2 rounded-xl bg-teal-500/10 text-teal-600">
                  <mat-icon class="text-xl">dns</mat-icon>
                </div>
                <div>
                  <h3 class="text-base font-bold text-slate-900 dark:text-white">REST API Backend Integration</h3>
                  <p class="text-xs text-slate-500">Connect Spring Boot / Express REST endpoints or use self-contained storage</p>
                </div>
              </div>
              <button (click)="closeApiModal()" class="text-slate-400 hover:text-slate-600">
                <mat-icon>close</mat-icon>
              </button>
            </div>

            <div class="space-y-4">
              <div class="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800/50 flex items-center justify-between">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">Current Integration Mode</span>
                  <p class="text-xs font-bold text-slate-900 dark:text-white">Full-Stack Express Proxy & Mock Database Service</p>
                </div>
                <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-teal-600 text-white flex items-center gap-1 shrink-0">
                  <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> ONLINE
                </span>
              </div>

              <div class="space-y-2">
                <h4 class="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Configured REST API Routes</h4>
                <div class="space-y-1.5 text-xs font-mono">
                  <div class="flex justify-between items-center p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700">
                    <span class="text-emerald-600 dark:text-emerald-400 font-bold">GET / POST / PUT</span>
                    <span class="text-slate-700 dark:text-slate-300">/api/events</span>
                    <span class="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded font-bold text-slate-700 dark:text-slate-200">Event Directory</span>
                  </div>
                  <div class="flex justify-between items-center p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700">
                    <span class="text-emerald-600 dark:text-emerald-400 font-bold">GET / POST / DELETE</span>
                    <span class="text-slate-700 dark:text-slate-300">/api/registrations</span>
                    <span class="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded font-bold text-slate-700 dark:text-slate-200">Tickets & Passes</span>
                  </div>
                  <div class="flex justify-between items-center p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700">
                    <span class="text-blue-600 dark:text-blue-400 font-bold">GET / PUT</span>
                    <span class="text-slate-700 dark:text-slate-300">/api/attendees</span>
                    <span class="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded font-bold text-slate-700 dark:text-slate-200">User Profiles</span>
                  </div>
                  <div class="flex justify-between items-center p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700">
                    <span class="text-amber-600 dark:text-amber-400 font-bold">GET / PUT</span>
                    <span class="text-slate-700 dark:text-slate-300">/api/organizers</span>
                    <span class="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded font-bold text-slate-700 dark:text-slate-200">Hosts & Orgs</span>
                  </div>
                  <div class="flex justify-between items-center p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700">
                    <span class="text-purple-600 dark:text-purple-400 font-bold">GET</span>
                    <span class="text-slate-700 dark:text-slate-300">/api/admin/stats</span>
                    <span class="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded font-bold text-slate-700 dark:text-slate-200">System Metrics</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex justify-end pt-2 border-t border-slate-200 dark:border-slate-700">
              <button (click)="closeApiModal()" class="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors">
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      }
    </header>
  `
})
export class NavbarComponent {
  authService = inject(AuthService);
  notificationService = inject(NotificationService);
  themeService = inject(ThemeService);
  router = inject(Router);

  user = this.authService.currentUser;
  isDarkMode = this.themeService.isDarkMode;

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  isRoleMenuOpen = signal(false);
  isNotifOpen = signal(false);
  isMobileMenuOpen = signal(false);
  isApiModalOpen = signal(false);

  dashboardLink = computed(() => {
    const role = this.user()?.role;
    if (role === 'ORGANIZER') return '/dashboard/organizer';
    if (role === 'ADMIN') return '/dashboard/admin';
    return '/dashboard/attendee';
  });

  userNotifs = signal<{ notificationId: number; message: string; sentAt: string }[]>([
    { notificationId: 1, message: 'Your registration for Global AI & Cloud Summit 2026 is confirmed!', sentAt: '2026-07-29T10:00:00' },
    { notificationId: 2, message: 'Welcome to Eventify! Explore upcoming workshops and tech expos.', sentAt: '2026-07-28T14:30:00' }
  ]);

  unreadCount = computed(() => this.userNotifs().length);

  openApiModal() {
    this.isApiModalOpen.set(true);
  }

  closeApiModal() {
    this.isApiModalOpen.set(false);
  }

  toggleRoleMenu() {
    this.isRoleMenuOpen.update(v => !v);
    this.isNotifOpen.set(false);
  }

  toggleNotifications() {
    this.isNotifOpen.update(v => !v);
    this.isRoleMenuOpen.set(false);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }

  selectRole(role: UserType) {
    this.authService.switchRole(role);
    this.isRoleMenuOpen.set(false);
    this.router.navigate([this.dashboardLink()]);
  }

  selectGuestRole() {
    this.authService.logout();
    this.isRoleMenuOpen.set(false);
    this.router.navigate(['/']);
  }

  markAllRead() {
    this.notificationService.markAllAsRead();
    this.userNotifs.set([]);
    this.isNotifOpen.set(false);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
