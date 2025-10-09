export const config = {
  gemini: {
    model: 'gemini-2.5-flash',
    // Fix: Aligned discoveryModel with the allowed models.
    discoveryModel: 'gemini-2.5-flash',
    maxRetries: 3,
    timeoutMs: 30000,
  },
  capabilities: {
    preFilterDevices: true,
    cacheSchemas: true,
  }
} as const;