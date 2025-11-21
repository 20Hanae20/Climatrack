import { RateLimiterMemory } from 'rate-limiter-flexible';

// Simple in-memory rate limiter: 20 requests per minute per key
export const createRateLimiter = (points = 20, duration = 60) =>
  new RateLimiterMemory({ points, duration });

export const apiRateLimiter = createRateLimiter(60, 60); // 60 req/min
