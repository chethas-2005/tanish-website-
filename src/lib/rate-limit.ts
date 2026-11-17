import { Redis } from '@upstash/redis';

// Create a new map for simple memory fallback if redis is not configured
const memoryCache = new Map<string, { count: number; timestamp: number }>();

const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

let redis: Redis | null = null;
if (redisUrl && redisToken) {
  redis = new Redis({
    url: redisUrl,
    token: redisToken,
  });
}

/**
 * Rate limit checking
 * @param identifier Usually an IP address
 * @param limit Max number of requests
 * @param windowInSec Time window in seconds
 * @returns boolean true if allowed, false if limit exceeded
 */
export async function checkRateLimit(
  identifier: string,
  limit: number = 3,
  windowInSec: number = 600 // default 10 minutes
): Promise<boolean> {
  const key = `rate-limit:${identifier}`;

  if (redis) {
    try {
      const count = await redis.incr(key);
      if (count === 1) {
        await redis.expire(key, windowInSec);
      }
      return count <= limit;
    } catch (e) {
      console.error('Redis rate limit error, falling back to memory', e);
      // Fallback below
    }
  }

  // Memory fallback
  const now = Date.now();
  const entry = memoryCache.get(key);

  if (!entry) {
    memoryCache.set(key, { count: 1, timestamp: now });
    return true;
  }

  // Check if window expired
  if (now - entry.timestamp > windowInSec * 1000) {
    memoryCache.set(key, { count: 1, timestamp: now });
    return true;
  }

  // Still in window
  entry.count += 1;
  memoryCache.set(key, entry);
  
  return entry.count <= limit;
}
