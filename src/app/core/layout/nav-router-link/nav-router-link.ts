import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav-router-link',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav-router-link.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavRouterLink {
  linkTo = input<string>();
  ariaCurrent = input<string>('page');
  exact = input<boolean>(true);
}
