import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DsgButton, DsgInput } from '../../shared/components';

@Component({
  selector: 'app-contact-page',
  imports: [DsgButton, DsgInput],
  templateUrl: './contact-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPage {}
