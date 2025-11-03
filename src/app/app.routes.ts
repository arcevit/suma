import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home-page').then((m) => m.HomePage),
    title: 'Home',
  },
  {
    path: 'products',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/product/pages/products/products').then((m) => m.ProductsPage),
        title: 'Products',
      },
      {
        path: ':productId',
        loadComponent: () =>
          import('./features/product/pages/product/product').then((m) => m.ProductPage),
        title: 'Product Details',
      },
    ],
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/product/pages/cart-page/cart-page').then((m) => m.CartPage),
    title: 'Shopping cart',
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact-page').then((m) => m.ContactPage),
    title: 'Contact',
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components').then((m) => m.NotFoundPage),
  },
];
