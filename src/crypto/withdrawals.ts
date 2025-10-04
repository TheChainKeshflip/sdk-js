/**
 * Crypto withdrawal operations
 */
import type { KeshPayClient } from '../client';
import type { CryptoWithdrawalRequest, CryptoWithdrawalResponse } from '../types';

export class CryptoWithdrawals {
  constructor(private client: KeshPayClient) {}

  /**
   * Create a new crypto withdrawal
   *
   * @example
   * ```typescript
   * const withdrawal = await client.crypto.withdrawals.create({
   *   asset: 'USDC',
   *   chainId: '1',
   *   amount: '50.00',
   *   toAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
   *   idempotencyKey: 'withdrawal_001'
   * });
   * console.log(`Withdrawal ID: ${withdrawal.withdrawalId}`);
   * ```
   */
  async create(
    request: Omit<CryptoWithdrawalRequest, 'partnerId'> & { partnerId?: string }
  ): Promise<CryptoWithdrawalResponse> {
    const partnerId = request.partnerId || this.client.partnerId;
    if (!partnerId) {
      throw new Error('partnerId must be provided or set on client');
    }

    const payload: CryptoWithdrawalRequest = {
      ...request,
      partnerId,
    };

    return this.client.request<CryptoWithdrawalResponse>(
      'POST',
      '/api/v1/crypto/withdrawals',
      payload
    );
  }

  /**
   * Get withdrawal by ID
   */
  async get(withdrawalId: string): Promise<any> {
    return this.client.request('GET', `/api/v1/crypto/withdrawals/${withdrawalId}`);
  }

  /**
   * Cancel a pending withdrawal
   */
  async cancel(withdrawalId: string): Promise<any> {
    return this.client.request('POST', `/api/v1/crypto/withdrawals/${withdrawalId}/cancel`);
  }
}
