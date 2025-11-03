import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'product-card',
  imports: [RouterLink],
  templateUrl: './card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  name = input('');
  color = input('');
  price = input(0, {
    transform: (v) => Number(v),
  });
  imageUrl = input('');
  productId = input('');
  readonly addItemEvent = output<string>();

  addToCart(id: string) {
    this.addItemEvent.emit(id);
  }
}
