import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ButtonType, ButtonVariant } from './type';
import { btnBaseClasses, BtnVariants, disabledClasses } from './util';

@Component({
  selector: 'dsg-button',
  imports: [],
  templateUrl: './button.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DsgButton {
  type = input<ButtonType>('button');
  variant = input<ButtonVariant>('primary');
  disabled = input<boolean>(false);
  class = input<string>('');

  get classes(): string {
    const variants = BtnVariants[this.variant()];

    const disabledClass = disabledClasses(this.disabled());

    return `${btnBaseClasses} ${variants} ${disabledClass} ${this.class()}`.trim();
  }
}
