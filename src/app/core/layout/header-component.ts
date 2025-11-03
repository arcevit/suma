import { Component } from '@angular/core';
import { NavRouterLink } from './nav-router-link/nav-router-link';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header-component',
  imports: [NavRouterLink, RouterLink],
  templateUrl: './header-component.html',
})
export class HeaderComponent {
  readonly navLinks = [
    {
      id: 1,
      name: 'Home',
      exact: true,
      linkTo: '/',
    },
    {
      id: 2,
      name: 'Products',
      exact: false,
      linkTo: '/products',
    },
    {
      id: 3,
      name: 'Contact',
      exact: true,
      linkTo: '/contact',
    },
  ];
}
