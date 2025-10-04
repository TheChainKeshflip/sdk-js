/**
 * Webhook signature validation
 */
import * as crypto from 'crypto';
import { WebhookValidationError } from '../exceptions';

export class WebhookValidator {
  constructor(private webhookSecret: string) {}

  /**
   * Validate webhook signature
   */
  validateSignature(payload: string | Buffer, signature: string): boolean {
    const payloadBuffer = typeof payload === 'string' ? Buffer.from(payload) : payload;

    // Calculate expected signature
    const expectedSignature = crypto
      .createHmac('sha256', this.webhookSecret)
      .update(payloadBuffer)
      .digest('hex');

    // Compare signatures (constant time comparison)
    const isValid = crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(signature));

    if (!isValid) {
      throw new WebhookValidationError('Invalid webhook signature');
    }

    return true;
  }

  /**
   * Verify webhook signature without throwing
   */
  verifyWebhook(payload: string | Buffer, signature: string): boolean {
    try {
      return this.validateSignature(payload, signature);
    } catch {
      return false;
    }
  }
}
