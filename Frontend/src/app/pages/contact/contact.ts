import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div class="text-center max-w-2xl mx-auto space-y-3">
        <span class="text-xs font-bold uppercase tracking-widest text-blue-600">Get In Touch</span>
        <h1 class="text-3xl font-black text-slate-900 dark:text-white">How Can We Help You?</h1>
        <p class="text-xs text-slate-500">Have questions about organizing an event, API integration, or ticketing?</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <!-- Contact Information Cards -->
        <div class="space-y-4">
          <div class="p-6 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm flex items-start gap-4">
            <div class="w-10 h-10 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              <mat-icon class="text-xl">email</mat-icon>
            </div>
            <div>
              <h3 class="text-xs font-bold text-slate-900 dark:text-white">Email Support</h3>
              <p class="text-xs text-slate-500 mt-1">support&#64;eventify.com</p>
              <p class="text-[11px] text-slate-400">Response within 2 hours</p>
            </div>
          </div>

          <div class="p-6 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm flex items-start gap-4">
            <div class="w-10 h-10 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center shrink-0">
              <mat-icon class="text-xl">call</mat-icon>
            </div>
            <div>
              <h3 class="text-xs font-bold text-slate-900 dark:text-white">Phone Inquiries</h3>
              <p class="text-xs text-slate-500 mt-1">+1 (800) 555-EVNT</p>
              <p class="text-[11px] text-slate-400">Mon-Fri 9:00 AM - 6:00 PM EST</p>
            </div>
          </div>

          <div class="p-6 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm flex items-start gap-4">
            <div class="w-10 h-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
              <mat-icon class="text-xl">location_city</mat-icon>
            </div>
            <div>
              <h3 class="text-xs font-bold text-slate-900 dark:text-white">Headquarters</h3>
              <p class="text-xs text-slate-500 mt-1">100 Innovation Way, Suite 400</p>
              <p class="text-[11px] text-slate-400">San Francisco, CA 94105</p>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="lg:col-span-2 bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm">
          <h2 class="text-base font-bold text-slate-900 dark:text-white mb-6">Send Us a Direct Message</h2>

          <form [formGroup]="contactForm" (ngSubmit)="submitMessage()" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-name" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  formControlName="name"
                  placeholder="e.g. John Doe"
                  class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label for="contact-email" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  formControlName="email"
                  placeholder="john@company.com"
                  class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label for="contact-subject" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Subject</label>
              <input
                id="contact-subject"
                type="text"
                formControlName="subject"
                placeholder="How can we assist you?"
                class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label for="contact-message" class="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Message</label>
              <textarea
                id="contact-message"
                formControlName="message"
                rows="4"
                placeholder="Type your detailed message..."
                class="w-full bg-slate-50 dark:bg-slate-700/50 text-xs text-slate-900 dark:text-white p-3 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              [disabled]="contactForm.invalid || isSending()"
              class="px-6 py-3 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition-all shadow-md shadow-blue-500/20"
            >
              {{ isSending() ? 'Sending...' : 'Send Message' }}
            </button>
          </form>
        </div>

      </div>

    </div>
  `
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);

  isSending = signal(false);

  contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  submitMessage() {
    if (this.contactForm.valid) {
      this.isSending.set(true);
      setTimeout(() => {
        this.isSending.set(false);
        this.toast.success('Message Delivered', 'Thank you for reaching out! Our team will reply shortly.');
        this.contactForm.reset();
      }, 600);
    }
  }
}
