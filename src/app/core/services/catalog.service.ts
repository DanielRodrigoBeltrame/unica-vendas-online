import { Injectable, computed, signal } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { BANNERS, CATEGORIES, PRODUCTS } from '../../mocks/catalog.mock';
import { Banner, Category, Product } from '../../models/catalog.models';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly productsState = signal<Product[]>(PRODUCTS);
  private readonly categoriesState = signal<Category[]>(CATEGORIES);
  private readonly bannersState = signal<Banner[]>(BANNERS);

  readonly products = this.productsState.asReadonly();
  readonly categories = this.categoriesState.asReadonly();
  readonly banners = this.bannersState.asReadonly();
  readonly featuredProducts = computed(() => this.productsState().slice(0, 4));

  getProducts(): Observable<Product[]> {
    return of(this.productsState()).pipe(delay(250));
  }

  getProductBySlug(slug: string): Observable<Product | undefined> {
    return of(this.productsState().find((product) => product.slug === slug)).pipe(delay(150));
  }

  getRelatedProducts(category: string, slug: string): Observable<Product[]> {
    return of(
      this.productsState()
        .filter((product) => product.category === category && product.slug !== slug)
        .slice(0, 3)
    ).pipe(delay(120));
  }
}