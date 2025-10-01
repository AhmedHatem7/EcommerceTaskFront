import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { cantReturnToLoginGuardGuard } from '../core/services/cant-return-to-login-guard.guard';

describe('cantReturnToLoginGuardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => cantReturnToLoginGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
