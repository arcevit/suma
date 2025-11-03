import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';

@Component({
  selector: 'app-cart-card-component',
  imports: [],
  templateUrl: './cart-card-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartCardComponent {
  name = input('');
  color = input('');
  price = input(0, {
    transform: (v) => Number(v),
  });
  imageUrl = input('');
  productId = input('');
  quantity = input(0, {
    transform: (v) => Number(v),
  });
  readonly removeItemEvent = output<string>();
  removeFromCart(id: string) {
    this.removeItemEvent.emit(id);
  }
}
