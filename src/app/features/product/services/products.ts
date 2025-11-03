import { httpResource } from '@angular/common/http';
import { effect, Injectable, signal } from '@angular/core';
import { IProduct } from '../models/Product';
import { BASE_API_URL } from '../../../core/api/api';

const productsUrl = `${BASE_API_URL}products.json`;

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  products = httpResource<IProduct[]>(() => productsUrl);

  cartItems = signal<IProduct[]>([]);

  addProductToCart(id: string) {
    this.cartItems.update((prev) => {
      const existingProduct = prev.find((p) => p.id === id);
      if (existingProduct) {
        const edittedProduct = prev.map((p) =>
          p.id === id ? { ...p, quantity: p.quantity ? p.quantity + 1 : 1 } : p
        );
        return edittedProduct;
      }
      const product = this.products.value()?.find((p) => p.id === id);
      if (product) {
        const newItem = { ...product, quantity: product?.quantity ? product.quantity + 1 : 1 };
        return [...prev, newItem];
      }
      return prev;
    });
  }

  removeProductFromCart(id: string) {
    this.cartItems.update((prev) => prev.filter((p) => p.id !== id));
  }

  getSubTotal(): string {
    const subTotal = this.cartItems().reduce((n, { price, quantity }) => n + price * quantity!, 0);
    return Number(subTotal).toFixed(2);
  }
}
