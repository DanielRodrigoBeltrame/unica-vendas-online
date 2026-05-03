import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./layout/shell/shell.component').then((module) => module.ShellComponent),
		children: [
			{
				path: '',
				loadComponent: () => import('./pages/home/home-page.component').then((module) => module.HomePageComponent)
			},
			{
				path: 'produtos',
				loadComponent: () => import('./pages/products/products-page.component').then((module) => module.ProductsPageComponent)
			},
			{
				path: 'produtos/:slug',
				loadComponent: () => import('./pages/product-detail/product-detail-page.component').then((module) => module.ProductDetailPageComponent)
			},
			{
				path: 'carrinho',
				loadComponent: () => import('./pages/cart/cart-page.component').then((module) => module.CartPageComponent)
			},
			{
				path: 'checkout',
				loadComponent: () => import('./pages/checkout/checkout-page.component').then((module) => module.CheckoutPageComponent)
			},
			{
				path: 'favoritos',
				loadComponent: () => import('./pages/favorites/favorites-page.component').then((module) => module.FavoritesPageComponent)
			},
			{
				path: 'login',
				loadComponent: () => import('./pages/login/login-page.component').then((module) => module.LoginPageComponent)
			},
			{
				path: 'cadastro',
				loadComponent: () => import('./pages/register/register-page.component').then((module) => module.RegisterPageComponent)
			},
			{
				path: 'perfil',
				loadComponent: () => import('./pages/profile/profile-page.component').then((module) => module.ProfilePageComponent)
			}
		]
	},
	{
		path: '**',
		redirectTo: ''
	}
];
