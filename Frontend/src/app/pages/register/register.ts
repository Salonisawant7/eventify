import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { UserType } from '../../core/models';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  if (password && confirmPassword && password.value !== confirmPassword.value) {
    return { passwordMismatch: true };
  }
  return null;
}

@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div class="max-w-lg w-full bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700 shadow-xl space-y-6">
        
        <div class="text-center space-y-2">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 text-white flex items-center justify-center mx-auto shadow-md">
            <mat-icon class="text-2xl">person_add</mat-icon>
          </div>
          <h1 class="text-2xl font-black text-slate-900 dark:text-white">Create Your Account</h1>
          <p class="text-xs text-slate-500">Join Eventify to book tickets or publish your own events.</p>
        </div>

        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-4">
          
          <!-- Role Toggle Selector -->
          <div class="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-700/50 rounded-2xl">
            <button
              type="button"
              (click)="selectRole('ATTENDEE')"
              class="py-2 text-xs font-bold rounded-xl transition-all"
              [class.bg-white]="selectedRole() === 'ATTENDEE'"
              [class.text-blue-600]="selectedRole() === 'ATTENDEE'"
              [class.shadow-sm]="selectedRole() === 'ATTENDEE'"
              [class.text-slate-500]="selectedRole() !== 'ATTENDEE'"
            >
              Attendee Account
            </button>
            <button
              type="button"
              (click)="selectRole('ORGANIZER')"
              class="py-2 text-xs font-bold rounded-xl transition-all"
              [class.bg-white]="selectedRole() === 'ORGANIZER'"
              [class.text-teal-600]="selectedRole() === 'ORGANIZER'"
              [class.shadow-sm]="selectedRole() === 'ORGANIZER'"
              [class.text-slate-500]="selectedRole() !== 'ORGANIZER'"
            >
              Event Organizer
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="reg-name" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Full Name</label>
              <input
                id="reg-name"
                type="text"
                formControlName="name"
                placeholder="e.g. Alex Johnson"
                class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label for="reg-phone" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Phone Number</label>
              <input
                id="reg-phone"
                type="tel"
                formControlName="phone"
                placeholder="+1 (555) 000-0000"
                class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label for="reg-email" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Email Address</label>
            <input
              id="reg-email"
              type="email"
              formControlName="email"
              placeholder="alex@company.com"
              class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
            />
          </div>

          @if (selectedRole() === 'ORGANIZER') {
            <div>
              <label for="reg-org" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Organization / Business Name</label>
              <input
                id="reg-org"
                type="text"
                formControlName="organizationName"
                placeholder="e.g. Global Tech Events Inc."
                class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>
          }

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="reg-password" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Password</label>
              <input
                id="reg-password"
                type="password"
                formControlName="password"
                placeholder="••••••••"
                class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label for="reg-confirm" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Confirm Password</label>
              <input
                id="reg-confirm"
                type="password"
                formControlName="confirmPassword"
                placeholder="••••••••"
                class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          @if (registerForm.errors?.['passwordMismatch'] && registerForm.controls.confirmPassword.touched) {
            <p class="text-[10px] text-rose-500">Passwords do not match!</p>
          }

          <button
            type="submit"
            [disabled]="registerForm.invalid || isLoading()"
            class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20"
          >
            {{ isLoading() ? 'Creating Account...' : 'Complete Registration' }}
          </button>
        </form>

        <div class="text-center text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-700">
          Already registered?
          <a routerLink="/login" class="font-bold text-blue-600 hover:underline">Log In</a>
        </div>

      </div>
    </div>
  `
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  selectedRole = signal<UserType>('ATTENDEE');
  isLoading = signal(false);

  registerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(8)]],
    organizationName: [''],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  }, { validators: passwordMatchValidator });

  selectRole(role: UserType) {
    this.selectedRole.set(role);
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading.set(true);
      const val = this.registerForm.value;

      this.authService.register({
        name: val.name!,
        email: val.email!,
        phone: val.phone!,
        password: val.password!,
        userType: this.selectedRole(),
        organizationName: val.organizationName || undefined
      }).subscribe(user => {
        this.isLoading.set(false);
        if (user.role === 'ORGANIZER') {
          this.router.navigate(['/dashboard/organizer']);
        } else {
          this.router.navigate(['/dashboard/attendee']);
        }
      });
    }
  }
}
