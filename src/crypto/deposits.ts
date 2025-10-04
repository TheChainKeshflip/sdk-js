/**
 * Crypto deposit operations
 */
import type { KeshPayClient } from '../client';
import type { CryptoDepositRequest, CryptoDepositResponse } from '../types';

export class CryptoDeposits {
  constructor(private client: KeshPayClient) {}

  /**
   * Create a new crypto deposit request
   *
   * @example
   * ```typescript
   * const deposit = await client.crypto.deposits.create({
   *   asset: 'USDC',
   *   chainId: '1',
   *   amount: '100.00',
   *   idempotencyKey: 'deposit_001'
   * });
   * console.log(`Send ${deposit.asset} to: ${deposit.address}`);
   * ```
   */
  async create(
    request: Omit<CryptoDepositRequest, 'partnerId'> & { partnerId?: string }
  ): Promise<CryptoDepositResponse> {
    const partnerId = request.partnerId || this.client.partnerId;
    if (!partnerId) {
      throw new Error('partnerId must be provided or set on client');
    }

    const payload: CryptoDepositRequest = {
      ...request,
      partnerId,
      currency: request.currency || 'USD',
    };

    return this.client.request<CryptoDepositResponse>('POST', '/api/v1/crypto/deposits', payload);
  }

  /**
   * Get deposit by ID
   *
   * @example
   * ```typescript
   * const deposit = await client.crypto.deposits.get('68e088c7d393ae4f9556e2a7');
   * console.log(`Status: ${deposit.data.status}`);
   * ```
   */
  async get(depositId: string): Promise<any> {
    return this.client.request('GET', `/api/v1/crypto/deposits/${depositId}`);
  }

  /**
   * List deposits for a partner
   *
   * @example
   * ```typescript
   * const deposits = await client.crypto.deposits.list({ status: 'PENDING' });
   * for (const deposit of deposits.data) {
   *   console.log(`${deposit.asset}: ${deposit.amount}`);
   * }
   * ```
   */
  async list(options?: { partnerId?: string; status?: string; limit?: number }): Promise<any> {
    const partnerId = options?.partnerId || this.client.partnerId;
    if (!partnerId) {
      throw new Error('partnerId must be provided or set on client');
    }

    const params: Record<string, any> = {
      limit: options?.limit || 50,
    };

    if (options?.status) {
      params.status = options.status;
    }

    return this.client.request(
      'GET',
      `/api/v1/crypto/deposits/partner/${partnerId}`,
      undefined,
      params
    );
  }
}
