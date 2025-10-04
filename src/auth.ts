/**
 * Authentication utilities for KeshPay API
 */
import * as crypto from 'crypto';

export class AuthManager {
  private apiKey: string;
  private apiSecret: string;

  constructor(apiKey: string, apiSecret: string) {
    this.apiKey = apiKey;
    this.apiSecret = apiSecret;
  }

  /**
   * Generate HMAC-SHA256 signature for API request
   */
  generateSignature(method: string, path: string, timestamp: string, body: string = ''): string {
    // Create string to sign: METHOD|PATH|TIMESTAMP|BODY
    const stringToSign = `${method}|${path}|${timestamp}|${body}`;

    // Generate HMAC-SHA256 signature
    const signature = crypto
      .createHmac('sha256', this.apiSecret)
      .update(stringToSign)
      .digest('hex');

    return signature;
  }

  /**
   * Get authentication headers for API request
   */
  getAuthHeaders(method: string, path: string, body: string = ''): Record<string, string> {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const signature = this.generateSignature(method, path, timestamp, body);

    return {
      'X-API-Key': this.apiKey,
      'X-Signature': signature,
      'X-Timestamp': timestamp,
    };
  }
}
