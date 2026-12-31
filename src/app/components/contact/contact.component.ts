import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { isPlatformBrowser, NgIf } from '@angular/common';

interface ContactForm {
  name: string;
  email: string;
  type: 'message' | 'cv';
  message: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  form: ContactForm = { name: '', email: '', type: 'message', message: '' };
  submitted = false;
  sending = false;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  get isCV() {
    return this.form.type === 'cv';
  }

  setType(type: 'message' | 'cv') {
    this.form.type = type;
  }

  onSubmit() {
    this.sending = true;

    const subject = `New ${this.isCV ? 'CV Request' : 'Message'} from ${this.form.name}`;
    const bodyLines = [
      `Name: ${this.form.name}`,
      `Email: ${this.form.email}`,
      `Type: ${this.isCV ? 'CV Request' : 'Message'}`,
    ];
    if (!this.isCV && this.form.message.trim()) {
      bodyLines.push('', 'Message:', this.form.message.trim());
    }

    const mailtoLink = `mailto:gefyaqiilah26@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    if (isPlatformBrowser(this.platformId)) {
      window.location.href = mailtoLink;
    }

    setTimeout(() => {
      this.sending = false;
      this.submitted = true;
    }, 300);
  }

  reset() {
    this.form = { name: '', email: '', type: 'message', message: '' };
    this.submitted = false;
  }
}
