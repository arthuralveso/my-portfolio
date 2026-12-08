import { Component, input } from '@angular/core';

import { CASES } from '../data/content.data';

/** The cases set as a book's contents page: title, dotted leader, figure on the right. */
@Component({
  selector: 'app-case-list',
  templateUrl: './case-list.component.html',
  styleUrl: './case-list.component.scss',
})
export class CaseListComponent {
  readonly showTags = input(false);
  protected readonly cases = CASES;
}
