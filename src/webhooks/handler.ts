/**
 * Webhook event handler
 */
import { WebhookValidator } from './validator';
import type { WebhookEvent, WebhookHandler } from '../types';

export class WebhookHandler {
  private validator: WebhookValidator;
  private handlers: Map<string, WebhookHandler>;

  constructor(webhookSecret: string) {
    this.validator = new WebhookValidator(webhookSecret);
    this.handlers = new Map();
  }

  /**
   * Register event handler
   *
   * @example
   * ```typescript
   * client.webhooks.on('crypto.deposit.updated', (event) => {
   *   console.log(`Deposit ${event.data.depositId} updated`);
   * });
   * ```
   */
  on(eventType: string, handler: WebhookHandler): void {
    this.handlers.set(eventType, handler);
  }

  /**
   * Remove event handler
   */
  off(eventType: string): void {
    this.handlers.delete(eventType);
  }

  /**
   * Handle webhook event
   *
   * @example
   * ```typescript
   * // In your Express.js webhook endpoint
   * app.post('/webhooks/keshpay', async (req, res) => {
   *   const signature = req.headers['x-signature'];
   *   const payload = JSON.stringify(req.body);
   *
   *   const event = await client.webhooks.handle(payload, signature);
   *
   *   res.json({ success: true });
   * });
   * ```
   */
  async handle(
    payload: string | Record<string, any>,
    signature?: string,
    validate: boolean = true
  ): Promise<WebhookEvent> {
    // Validate signature if provided
    if (validate && signature) {
      const payloadStr = typeof payload === 'string' ? payload : JSON.stringify(payload);
      this.validator.validateSignature(payloadStr, signature);
    }

    // Parse payload
    const eventData: WebhookEvent = typeof payload === 'string' ? JSON.parse(payload) : payload;

    // Route to handler if registered
    const handler = this.handlers.get(eventData.event);
    if (handler) {
      const result = handler(eventData);
      if (result instanceof Promise) {
        await result;
      }
    }

    return eventData;
  }

  /**
   * Get all registered handlers
   */
  getHandlers(): Map<string, WebhookHandler> {
    return new Map(this.handlers);
  }
}
