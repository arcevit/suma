import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'dsg-loading',
  imports: [],
  templateUrl: './loading.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadingComponent {}
