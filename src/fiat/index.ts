/**
 * Fiat operations module
 */
import { FiatDeposits } from './deposits';
import type { KeshPayClient } from '../client';

export class FiatModule {
  public deposits: FiatDeposits;

  constructor(client: KeshPayClient) {
    this.deposits = new FiatDeposits(client);
  }
}

export * from './deposits';
