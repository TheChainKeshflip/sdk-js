/**
 * Crypto balance operations
 */
import type { KeshPayClient } from '../client';
import type { CryptoBalanceResponse } from '../types';

export class CryptoBalances {
  constructor(private client: KeshPayClient) {}

  /**
   * Get crypto balance for specific chain and asset
   *
   * @example
   * ```typescript
   * const balance = await client.crypto.balances.get('1', 'USDC');
   * console.log(`Balance: ${balance.balance}`);
   * console.log(`Total deposits: ${balance.totalDeposits}`);
   * ```
   */
  async get(chainId: string, asset: string, partnerId?: string): Promise<CryptoBalanceResponse> {
    const pid = partnerId || this.client.partnerId;
    if (!pid) {
      throw new Error('partnerId must be provided or set on client');
    }

    return this.client.request<CryptoBalanceResponse>(
      'GET',
      `/api/v1/crypto/balances/${pid}/${chainId}/${asset}`
    );
  }

  /**
   * List all crypto balances for a partner
   *
   * @example
   * ```typescript
   * const balances = await client.crypto.balances.list();
   * for (const balance of balances) {
   *   console.log(`${balance.asset} on chain ${balance.chainId}: ${balance.balance}`);
   * }
   * ```
   */
  async list(partnerId?: string): Promise<CryptoBalanceResponse[]> {
    const pid = partnerId || this.client.partnerId;
    if (!pid) {
      throw new Error('partnerId must be provided or set on client');
    }

    const response = await this.client.request<any>('GET', `/api/v1/crypto/balances/${pid}`);

    return response.data || [];
  }
}
