import { ApiError } from '../types';

interface RetryOptions {
  maxAttempts?: number;
  baseDelayMs?: number;
  maxDelayMs?: number;
  shouldRetry?: (error: unknown) => boolean;
}

export async function withRetry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const {
    maxAttempts = 3,
    baseDelayMs = 1000,
    maxDelayMs = 10000,
    shouldRetry = () => true
  } = options;

  let lastError: unknown;
  
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      
      if (attempt === maxAttempts || !shouldRetry(error)) {
        throw error;
      }
      
      const delay = Math.min(
        baseDelayMs * Math.pow(2, attempt - 1),
        maxDelayMs
      );
      
      console.log(`Retry attempt ${attempt}/${maxAttempts} after ${delay}ms`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  
  throw lastError;
}

export function isRetryableError(error: unknown): boolean {
  if (error instanceof ApiError) {
    return error.retryable;
  }
  
  const message = error instanceof Error ? error.message : String(error);
  return (
    message.includes('429') ||
    message.includes('503') ||
    message.includes('timeout') ||
    message.includes('ECONNRESET')
  );
}

export function normalizeError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }
  
  const message = error instanceof Error ? error.message : 'Unknown error';
  
  if (message.includes('API key') || message.includes('401')) {
    return new ApiError(
      'Gemini API authentication failed',
      'AUTH_ERROR',
      false
    );
  }
  
  if (message.includes('429') || message.includes('quota')) {
    return new ApiError(
      'API rate limit exceeded',
      'RATE_LIMIT',
      true
    );
  }
  
  return new ApiError(
    `Gemini API error: ${message}`,
    'API_ERROR',
    isRetryableError(error)
  );
}