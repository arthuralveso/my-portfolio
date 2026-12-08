import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowDown, ArrowRight, ArrowUpRight, LucideAngularModule } from 'lucide-angular';

import { CaseListComponent } from '../../shared/case-list/case-list.component';
import { ContactPanelComponent } from '../../shared/contact-panel/contact-panel.component';
import { ABOUT, HOME, PROFILE, WORK } from '../../shared/data/content.data';
import { JobListComponent } from '../../shared/job-list/job-list.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, LucideAngularModule, CaseListComponent, JobListComponent, ContactPanelComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected readonly c = HOME;
  protected readonly work = WORK;
  protected readonly about = ABOUT;
  protected readonly profile = PROFILE;
  protected readonly icons = { ArrowDown, ArrowRight, ArrowUpRight };
  protected readonly clock = signal(this.now());

  constructor() {
    const id = setInterval(() => this.clock.set(this.now()), 20_000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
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
