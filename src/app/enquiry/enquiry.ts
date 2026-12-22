import { Component, ElementRef, ViewChild, signal } from '@angular/core';
import { Icon } from '../icon/icon';
import { profile } from '../profile';

@Component({
  selector: 'app-enquiry',
  imports: [Icon],
  templateUrl: './enquiry.html',
  styleUrl: './enquiry.css'
})
export class Enquiry {
  @ViewChild('popup') popup!: ElementRef<HTMLDialogElement>;
  profile = profile;

  // This field is added by Netlify at deploy time only when it recognises the form.
  direct = signal(!!document.querySelector('#netlify-registration input[name="form-name"][value="portfolio-enquiry"]'));
  sending = signal(false);
  sent = signal(false);
  notice = signal('');
  draft = signal('');

  open() {
    this.sent.set(false);
    this.clearNotice();
    this.popup.nativeElement.showModal();
  }

  clearNotice() {
    this.notice.set('');
    this.draft.set('');
  }

  checkText(event: Event) {
    const field = event.target as HTMLInputElement | HTMLTextAreaElement;
    field.setCustomValidity(field.value && !field.value.trim() ? 'Enter more than spaces.' : '');
  }

  async submit(event: Event) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    if (this.sending() || !form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const email = String(data.get('email')).trim();
    const topic = String(data.get('topic'));
    const message = String(data.get('message')).trim();
    const body = message + '\n\n' + name + '\n' + email;

    if (!this.direct()) {
      this.draft.set(body);
      this.notice.set('Send the draft in your email app. If it didn’t open, copy the message below.');
      window.location.href = 'mailto:' + profile.email + '?subject=' +
        encodeURIComponent(topic + ' enquiry from ' + name) + '&body=' + encodeURIComponent(body);
      return;
    }

    this.sending.set(true);
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'portfolio-enquiry', name, email, topic, message }),
        signal: AbortSignal.timeout(12000)
      });
      if (!response.ok) throw new Error('Enquiry failed');
      form.reset();
      this.sent.set(true);
    } catch {
      this.direct.set(false);
      this.notice.set('Delivery couldn’t be confirmed. Your message is still here. Try sending it by email.');
    } finally {
      this.sending.set(false);
    }
  }

  async copyMessage() {
    try {
      await navigator.clipboard.writeText(this.draft());
      this.notice.set('Copied. Paste the message into an email and send it to the address below.');
    } catch {
      this.notice.set('Select and copy the message below, then send it to my email address.');
    }
  }
}
