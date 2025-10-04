/**
 * Crypto operations module
 */
import { CryptoDeposits } from './deposits';
import { CryptoWithdrawals } from './withdrawals';
import { CryptoBalances } from './balances';
import type { KeshPayClient } from '../client';

export class CryptoModule {
  public deposits: CryptoDeposits;
  public withdrawals: CryptoWithdrawals;
  public balances: CryptoBalances;

  constructor(client: KeshPayClient) {
    this.deposits = new CryptoDeposits(client);
    this.withdrawals = new CryptoWithdrawals(client);
    this.balances = new CryptoBalances(client);
  }
}

export * from './deposits';
export * from './withdrawals';
export * from './balances';
