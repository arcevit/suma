import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DsgButton } from '../../shared/components';

@Component({
  selector: 'app-home-page',
  imports: [DsgButton],
  templateUrl: './home-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {}
