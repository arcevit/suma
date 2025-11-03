import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ProductService } from '../../services/product';
import { DsgButton } from '../../../../shared/components';
import { ProductsService } from '../../services/products';

@Component({
  selector: 'app-product',
  imports: [DsgButton],
  templateUrl: './product.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductPage {
  //product id will automatically be passed from the route params
  readonly productId = input('');
  protected productService = inject(ProductService);
  protected productsService = inject(ProductsService);
  readonly product = computed(() => this.productService.getById(this.productId()));
  stars = [1, 2, 3, 4, 5];

  addToCart(id: string) {
    this.productsService.addProductToCart(id);
  }
}
