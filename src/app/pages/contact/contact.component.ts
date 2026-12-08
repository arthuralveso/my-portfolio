import { Component } from '@angular/core';

import { ContactPanelComponent } from '../../shared/contact-panel/contact-panel.component';

@Component({
  selector: 'app-contact',
  imports: [ContactPanelComponent],
  template: '<app-contact-panel [primary]="true" />',
  styles: ':host { display: block; }',
})
export class ContactComponent {}
