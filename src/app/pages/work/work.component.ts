import { Component } from '@angular/core';

import { CaseListComponent } from '../../shared/case-list/case-list.component';
import { ContactPanelComponent } from '../../shared/contact-panel/contact-panel.component';
import { WORK } from '../../shared/data/content.data';
import { JobListComponent } from '../../shared/job-list/job-list.component';

@Component({
  selector: 'app-work',
  imports: [CaseListComponent, JobListComponent, ContactPanelComponent],
  templateUrl: './work.component.html',
  styleUrl: './work.component.scss',
})
export class WorkComponent {
  protected readonly c = WORK;
}
