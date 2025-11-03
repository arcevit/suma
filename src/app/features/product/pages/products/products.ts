import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { ProductsService } from '../../services/products';
import { LoadingComponent } from '../../../../shared/components';
import { ProductCardComponent } from '../../components/product-card/card';

@Component({
  selector: 'app-products',
  imports: [LoadingComponent, ProductCardComponent],
  templateUrl: './products.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsPage {
  protected productsService = inject(ProductsService);
  productsState = this.productsService.products;

  addToCart(id: string) {
    this.productsService.addProductToCart(id);
  }
}
