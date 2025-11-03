import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DsgButton } from '../../../../shared/components';
import { ProductsService } from '../../services/products';
import { CartCardComponent } from '../../components/cart-card/cart-card-component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart-page',
  imports: [DsgButton, CartCardComponent],
  templateUrl: './cart-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartPage {
  protected productsService = inject(ProductsService);
  protected cartItems = computed(() => this.productsService.cartItems());
  protected subTotal = computed(() => this.productsService.getSubTotal());

  removeFromCart(id: string) {
    this.productsService.removeProductFromCart(id);
  }

  private router = inject(Router);
  onGoBackShopping() {
    this.router.navigate(['/products']);
  }
}
