import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { ArrowDown, ArrowUpRight, Check, Copy, LucideAngularModule } from 'lucide-angular';

import { CONTACT, HOME, PROFILE, UI } from '../data/content.data';

/** The back cover: closes every page with the contact details and the footer line. */
@Component({
  selector: 'app-contact-panel',
  imports: [LucideAngularModule],
  templateUrl: './contact-panel.component.html',
  styleUrl: './contact-panel.component.scss',
})
export class ContactPanelComponent {
  /** true on /contact, where this panel is the page and its heading is the h1 */
  readonly primary = input(false);

  protected readonly c = CONTACT;
  protected readonly ui = UI;
  protected readonly p = PROFILE;
  protected readonly credit = HOME.credit;
  protected readonly timeLabel = HOME.timeLabel;
  protected readonly icons = { ArrowDown, ArrowUpRight, Check, Copy };
  protected readonly copied = signal(false);
  protected readonly clock = signal(this.now());

  constructor() {
    const id = setInterval(() => this.clock.set(this.now()), 20_000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.p.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  private now(): string {
    const time = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'America/Fortaleza',
    }).format(new Date());
    return `${time} · GMT-3`;
  }
}
