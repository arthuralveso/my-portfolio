import { Component } from '@angular/core';
import { ArrowRight, LucideAngularModule } from 'lucide-angular';

import { JOBS } from '../data/content.data';

@Component({
  selector: 'app-job-list',
  imports: [LucideAngularModule],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.scss',
})
export class JobListComponent {
  protected readonly jobs = JOBS;
  protected readonly ArrowRight = ArrowRight;
}
