/**
 * Main KeshPay client
 */
import axios, { AxiosInstance, AxiosError } from 'axios';
import { AuthManager } from './auth';
import { CryptoModule } from './crypto';
import { FiatModule } from './fiat';
import { WebhookHandler as WebhookHandlerClass } from './webhooks/handler';
import { AuthenticationError, ValidationError, APIError, NetworkError } from './exceptions';
import type { KeshPayClientConfig } from './types';

export class KeshPayClient {
  private auth: AuthManager;
  private httpClient: AxiosInstance;
  public partnerId?: string;

  // Service modules
  public crypto: CryptoModule;
  public fiat: FiatModule;
  public webhooks: WebhookHandlerClass;

  constructor(config: KeshPayClientConfig) {
    const {
      apiKey,
      apiSecret,
      partnerId,
      baseURL = 'https://api.keshpay.com',
      timeout = 30000,
    } = config;

    this.partnerId = partnerId;
    this.auth = new AuthManager(apiKey, apiSecret);

    // Initialize HTTP client
    this.httpClient = axios.create({
      baseURL,
      timeout,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Initialize service modules
    this.crypto = new CryptoModule(this);
    this.fiat = new FiatModule(this);
    this.webhooks = new WebhookHandlerClass(apiSecret);
  }

  /**
   * Make authenticated API request
   */
  async request<T = any>(
    method: string,
    path: string,
    data?: any,
    params?: Record<string, any>
  ): Promise<T> {
    try {
      const body = data ? JSON.stringify(data) : '';
      const authHeaders = this.auth.getAuthHeaders(method, path, body);

      const response = await this.httpClient.request({
        method,
        url: path,
        data,
        params,
        headers: authHeaders,
      });

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const responseData = axiosError.response?.data as any;
        const statusCode = axiosError.response?.status;

        if (statusCode === 401) {
          throw new AuthenticationError('Authentication failed', statusCode, responseData);
        } else if (statusCode === 400) {
          throw new ValidationError(
            responseData?.message || 'Validation failed',
            statusCode,
            responseData
          );
        } else if (statusCode && statusCode >= 400) {
          throw new APIError(responseData?.message || 'API error', statusCode, responseData);
        }
      }

      throw new NetworkError(`Network error: ${error}`);
    }
  }
}
