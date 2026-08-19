import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { UserType } from '../../core/models';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div class="max-w-md w-full bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700 shadow-xl space-y-6">
        
        <!-- Header -->
        <div class="text-center space-y-2">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 text-white flex items-center justify-center mx-auto shadow-md">
            <mat-icon class="text-2xl">lock</mat-icon>
          </div>
          <h1 class="text-2xl font-black text-slate-900 dark:text-white">Welcome Back</h1>
          <p class="text-xs text-slate-500">Sign in to manage your events, tickets, and notifications.</p>
        </div>

        <!-- Quick Demo Quick-Select Buttons -->
        <div class="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
          <span class="text-[10px] uppercase font-bold text-slate-400 block text-center">Instant Demo Sign-In</span>
          <div class="grid grid-cols-3 gap-2">
            <button
              (click)="fillDemo('ATTENDEE')"
              class="px-2 py-1.5 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold transition-all text-center"
            >
              Attendee
            </button>
            <button
              (click)="fillDemo('ORGANIZER')"
              class="px-2 py-1.5 rounded-xl border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-700 text-[11px] font-bold transition-all text-center"
            >
              Organizer
            </button>
            <button
              (click)="fillDemo('ADMIN')"
              class="px-2 py-1.5 rounded-xl border border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-700 text-[11px] font-bold transition-all text-center"
            >
              Admin
            </button>
          </div>
        </div>

        <!-- Login Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-4">
          
          <div>
            <label for="login-email" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Email Address</label>
            <div class="relative flex items-center">
              <mat-icon class="absolute left-3 text-slate-400 text-sm">email</mat-icon>
              <input
                id="login-email"
                type="email"
                formControlName="email"
                placeholder="alex.attendee@eventify.com"
                class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white pl-9 pr-3 py-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>
            @if (loginForm.controls.email.touched && loginForm.controls.email.invalid) {
              <p class="text-[10px] text-rose-500 mt-1">Please enter a valid email address.</p>
            }
          </div>

          <div>
            <label for="login-password" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Password</label>
            <div class="relative flex items-center">
              <mat-icon class="absolute left-3 text-slate-400 text-sm">lock</mat-icon>
              <input
                id="login-password"
                [type]="showPassword() ? 'text' : 'password'"
                formControlName="password"
                placeholder="••••••••"
                class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white pl-9 pr-10 py-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
              />
              <button
                type="button"
                (click)="toggleShowPassword()"
                class="absolute right-3 text-slate-400 hover:text-slate-600"
              >
                <mat-icon class="text-sm">{{ showPassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
            </div>
          </div>

          <button
            type="submit"
            [disabled]="loginForm.invalid || isLoading()"
            class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20"
          >
            {{ isLoading() ? 'Signing in...' : 'Sign In To Account' }}
          </button>
        </form>

        <div class="text-center text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-700">
          Don't have an account?
          <a routerLink="/register" class="font-bold text-blue-600 hover:underline">Create Account</a>
        </div>

      </div>
    </div>
  `
})
export class LoginComponent {
  private authService = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);

  isLoading = signal(false);
  showPassword = signal(false);

  loginForm = this.fb.group({
    email: ['alex.attendee@eventify.com', [Validators.required, Validators.email]],
    password: ['password123', [Validators.required, Validators.minLength(6)]]
  });

  toggleShowPassword() {
    this.showPassword.update(val => !val);
  }

  fillDemo(role: UserType) {
    if (role === 'ADMIN') {
      this.loginForm.patchValue({ email: 'admin@eventify.com', password: 'adminpassword' });
    } else if (role === 'ORGANIZER') {
      this.loginForm.patchValue({ email: 'organizer@eventify.com', password: 'organizerpassword' });
    } else {
      this.loginForm.patchValue({ email: 'alex.attendee@eventify.com', password: 'attendeepassword' });
    }
  }

//   onSubmit() {
//     if (this.loginForm.valid) {
//       this.isLoading.set(true);
//       const { email, password } = this.loginForm.value;

//       this.authService.login({ email: email!, password: password! }).subscribe(user => {
//         this.isLoading.set(false);
//         const returnUrl = this.route.snapshot.queryParams['returnUrl'];
//         if (returnUrl) {
//           this.router.navigateByUrl(returnUrl);
//         } else {
//           if (user.role === 'ORGANIZER') {
//             this.router.navigate(['/dashboard/organizer']);
//           } else if (user.role === 'ADMIN') {
//             this.router.navigate(['/dashboard/admin']);
//           } else {
//             this.router.navigate(['/dashboard/attendee']);
//           }
//         }
//       });
//     }
//   }
// }

onSubmit() {
  console.log("Submit Clicked");

  if (this.loginForm.valid) {
    console.log("Form Valid");

    this.isLoading.set(true);

    const { email, password } = this.loginForm.value;

    console.log("Email:", email);
    console.log("Password:", password);

    this.authService.login({
      email: email!,
      password: password!
    }).subscribe({
      next: (user) => {
        console.log("Login Success", user);

        this.isLoading.set(false);

        const returnUrl = this.route.snapshot.queryParams['returnUrl'];

        if (returnUrl) {
          this.router.navigateByUrl(returnUrl);
        } else {
          if (user.role === 'ORGANIZER') {
            this.router.navigate(['/dashboard/organizer']);
          } else if (user.role === 'ADMIN') {
            this.router.navigate(['/dashboard/admin']);
          } else {
            this.router.navigate(['/dashboard/attendee']);
          }
        }
      },
      error: (err) => {
        console.error("Login Error:", err);
        this.isLoading.set(false);
      }
    });

  } else {
    console.log("Form Invalid");
  }
}
}