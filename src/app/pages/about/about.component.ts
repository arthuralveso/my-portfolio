import { Component } from '@angular/core';

import { ContactPanelComponent } from '../../shared/contact-panel/contact-panel.component';
import { ABOUT, STACK } from '../../shared/data/content.data';

@Component({
  selector: 'app-about',
  imports: [ContactPanelComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly c = ABOUT;
  protected readonly stack = STACK;
}
