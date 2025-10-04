/**
 * Type definitions for KeshPay SDK
 */

// Common types
export type DepositStatus = 'PENDING' | 'CONFIRMED' | 'EXPIRED' | 'FAILED';
export type TransactionStatus = 'PENDING' | 'SUCCESS' | 'FAILED' | 'CONFIRMED';

// Crypto types
export interface CryptoDepositRequest {
  partnerId: string;
  asset: string;
  chainId: string;
  amount: string;
  idempotencyKey: string;
  currency?: string;
  reference?: string;
}

export interface CryptoDepositResponse {
  success: boolean;
  depositId: string;
  status: DepositStatus;
  address: string;
  asset: string;
  chainId: string;
  amount: string;
  expiresAt: string;
  message?: string;
}

export interface CryptoWithdrawalRequest {
  partnerId: string;
  asset: string;
  chainId: string;
  amount: string;
  toAddress: string;
  idempotencyKey: string;
  reference?: string;
}

export interface CryptoWithdrawalResponse {
  success: boolean;
  withdrawalId: string;
  status: string;
  transactionId?: string;
  hash?: string;
  message?: string;
}

export interface CryptoBalanceResponse {
  success: boolean;
  partnerId: string;
  chainId: string;
  asset: string;
  balance: string;
  totalDeposits: string;
  totalWithdrawals: string;
  lastUpdatedAt: string;
}

// Fiat types
export interface FiatDepositRequest {
  partnerId: string;
  provider: 'EVC' | 'SALAAM_BANK';
  customerNumber: string;
  amount: string;
  currency?: string;
  idempotencyKey: string;
  reference?: string;
}

export interface FiatDepositResponse {
  success: boolean;
  depositId: string;
  status: DepositStatus;
  provider: string;
  customerNumber: string;
  amount: string;
  currency: string;
  expiresAt: string;
  instructions?: string;
  message?: string;
}

// Webhook types
export interface WebhookEvent {
  event: string;
  timestamp: string;
  data: Record<string, any>;
}

export type WebhookHandler = (event: WebhookEvent) => void | Promise<void>;

// Client configuration
export interface KeshPayClientConfig {
  apiKey: string;
  apiSecret: string;
  partnerId?: string;
  baseURL?: string;
  timeout?: number;
}
