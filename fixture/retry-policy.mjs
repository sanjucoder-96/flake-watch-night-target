const defaultPolicy = { maxAttempts: 3, delayMs: 25 };

export function retryPolicy(overrides = {}) {
  return { ...defaultPolicy, ...overrides };
  // Ensure a copy is made to avoid shared state issues
}
