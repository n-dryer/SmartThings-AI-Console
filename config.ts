export const config = {
  gemini: {
    model: 'gemini-2.5-flash',
    discoveryModel: 'gemini-2.5-flash',
    maxRetries: 3,
    timeoutMs: 30000,
  },
  capabilities: {
    preFilterDevices: true,
    cacheSchemas: true,
  }
} as const;