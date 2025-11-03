import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DsgButton } from '../../button/button';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [DsgButton],
  templateUrl: './not-found.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {
  private router = inject(Router);
  onGoBackHome() {
    this.router.navigate(['/']);
  }
}
