import { Injectable, signal } from '@angular/core';
import { USER_MOCK } from '../../mocks/catalog.mock';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal(USER_MOCK);
}