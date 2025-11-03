import { ChangeDetectionStrategy, Component, input, Input, output, signal } from '@angular/core';
import { InputVariant, inputVariants } from './helper';

@Component({
  selector: 'dsg-input',
  templateUrl: './sdsinput.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DsgInput {
  value = signal<string>('');
  type = input<string>('text');
  label = input<string>('');
  placeholder = input<string>('');
  variant = input<InputVariant>('default');
  errorMessage = input<string>();
  onChangeValue = output<string>();

  get inputClasses(): string {
    return inputVariants[this.variant()];
  }
}
