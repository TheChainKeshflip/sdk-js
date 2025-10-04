/**
 * Fiat deposit operations (EVC/Salaam Bank)
 */
import type { KeshPayClient } from '../client';
import type { FiatDepositRequest, FiatDepositResponse } from '../types';

export class FiatDeposits {
  constructor(private client: KeshPayClient) {}

  /**
   * Create a new fiat deposit request (EVC or Salaam Bank)
   *
   * @example
   * ```typescript
   * // EVC deposit
   * const deposit = await client.fiat.deposits.create({
   *   provider: 'EVC',
   *   customerNumber: '+252612345678',
   *   amount: '50.00',
   *   idempotencyKey: 'evc_001'
   * });
   * console.log(`Deposit ID: ${deposit.depositId}`);
   * console.log(`Instructions: ${deposit.instructions}`);
   *
   * // Salaam Bank deposit
   * const salaamDeposit = await client.fiat.deposits.create({
   *   provider: 'SALAAM_BANK',
   *   customerNumber: '+252612345678',
   *   amount: '100.00',
   *   idempotencyKey: 'salaam_001'
   * });
   * ```
   */
  async create(
    request: Omit<FiatDepositRequest, 'partnerId'> & { partnerId?: string }
  ): Promise<FiatDepositResponse> {
    const partnerId = request.partnerId || this.client.partnerId;
    if (!partnerId) {
      throw new Error('partnerId must be provided or set on client');
    }

    const payload: FiatDepositRequest = {
      ...request,
      partnerId,
      currency: request.currency || 'USD',
    };

    return this.client.request<FiatDepositResponse>('POST', '/api/v1/fiat/deposits', payload);
  }

  /**
   * Get fiat deposit by ID
   *
   * @example
   * ```typescript
   * const deposit = await client.fiat.deposits.get('68e088c7d393ae4f9556e2a7');
   * console.log(`Status: ${deposit.data.status}`);
   * ```
   */
  async get(depositId: string): Promise<any> {
    return this.client.request('GET', `/api/v1/fiat/deposits/${depositId}`);
  }

  /**
   * List fiat deposits for a partner
   *
   * @example
   * ```typescript
   * const deposits = await client.fiat.deposits.list({
   *   provider: 'EVC',
   *   status: 'PENDING'
   * });
   * for (const deposit of deposits.data) {
   *   console.log(`${deposit.amount} USD - ${deposit.status}`);
   * }
   * ```
   */
  async list(options?: {
    partnerId?: string;
    provider?: 'EVC' | 'SALAAM_BANK';
    status?: string;
    limit?: number;
  }): Promise<any> {
    const partnerId = options?.partnerId || this.client.partnerId;
    if (!partnerId) {
      throw new Error('partnerId must be provided or set on client');
    }

    const params: Record<string, any> = {
      limit: options?.limit || 50,
    };

    if (options?.provider) {
      params.provider = options.provider;
    }

    if (options?.status) {
      params.status = options.status;
    }

    return this.client.request(
      'GET',
      `/api/v1/fiat/deposits/partner/${partnerId}`,
      undefined,
      params
    );
  }
}
