/**
 * KeshPay SDK exceptions
 */

export class KeshPayError extends Error {
  public statusCode?: number;
  public response?: any;

  constructor(message: string, statusCode?: number, response?: any) {
    super(message);
    this.name = 'KeshPayError';
    this.statusCode = statusCode;
    this.response = response;
    Object.setPrototypeOf(this, KeshPayError.prototype);
  }
}

export class AuthenticationError extends KeshPayError {
  constructor(message: string, statusCode?: number, response?: any) {
    super(message, statusCode, response);
    this.name = 'AuthenticationError';
    Object.setPrototypeOf(this, AuthenticationError.prototype);
  }
}

export class ValidationError extends KeshPayError {
  constructor(message: string, statusCode?: number, response?: any) {
    super(message, statusCode, response);
    this.name = 'ValidationError';
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

export class APIError extends KeshPayError {
  constructor(message: string, statusCode?: number, response?: any) {
    super(message, statusCode, response);
    this.name = 'APIError';
    Object.setPrototypeOf(this, APIError.prototype);
  }
}

export class NetworkError extends KeshPayError {
  constructor(message: string) {
    super(message);
    this.name = 'NetworkError';
    Object.setPrototypeOf(this, NetworkError.prototype);
  }
}

export class WebhookValidationError extends KeshPayError {
  constructor(message: string) {
    super(message);
    this.name = 'WebhookValidationError';
    Object.setPrototypeOf(this, WebhookValidationError.prototype);
  }
}
