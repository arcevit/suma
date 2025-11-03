import { inject, Injectable } from '@angular/core';
import { BASE_API_URL } from '../../../core/api/api';
import { ProductsService } from './products';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  readonly productsService = inject(ProductsService);

  getById(productId: string) {
    return this.productsService.products.value()?.find((p) => p.id === productId);
  }
}
