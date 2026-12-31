import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { isPlatformBrowser, NgIf } from '@angular/common';

@Component({
  selector: 'app-email-fab',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './email-fab.component.html',
  styleUrl: './email-fab.component.css'
})
export class EmailFabComponent {
  readonly emailAddress = 'gefyaqiilah26@gmail.com';
  isOpen = false;
  copied = false;
  sentHint = false;

  name = '';
  subject = '';
  body = '';

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  toggle() {
    this.isOpen = !this.isOpen;
    if (!this.isOpen) {
      this.sentHint = false;
    }
  }

  close() {
    this.isOpen = false;
    this.sentHint = false;
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isOpen) {
      this.close();
    }
  }

  onSubmit() {
    const cleanSubject = this.subject.trim() || `Message from ${this.name.trim()}`;
    const fullBody = `From: ${this.name.trim()}\n\n${this.body.trim()}`;
    const mailto = `mailto:${this.emailAddress}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(fullBody)}`;

    if (isPlatformBrowser(this.platformId)) {
      window.location.href = mailto;
    }

    this.sentHint = true;
  }

  async copyEmail() {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      await navigator.clipboard.writeText(this.emailAddress);
      this.copied = true;
      setTimeout(() => {
        this.copied = false;
      }, 1800);
    } catch {
      this.copied = false;
    }
  }
}
