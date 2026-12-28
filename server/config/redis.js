import Redis from 'ioredis';

const redisUrl = process.env.REDIS_URL?.trim();
let redisWarningLogged = false;

export const redisClient = redisUrl
  ? new Redis(redisUrl, {
      connectTimeout: 1000,
      maxRetriesPerRequest: 1,
      retryStrategy: (attempt) => Math.min(attempt * 250, 2000),
    })
  : null;

const warnRedisUnavailable = () => {
  if (redisWarningLogged) return;
  console.warn('[Redis] Unavailable; using in-memory rate limiting and bypassing cache.');
  redisWarningLogged = true;
};

if (redisClient) {
  redisClient.on('error', warnRedisUnavailable);
  redisClient.on('ready', () => {
    if (redisWarningLogged) console.info('[Redis] Connection restored.');
    redisWarningLogged = false;
  });
} else {
  warnRedisUnavailable();
}

export const isRedisReady = () => redisClient?.status === 'ready';

export const getRedisJSON = async (key) => {
  if (!isRedisReady()) return null;

  try {
    const cached = await redisClient.get(key);
    if (cached === null) return null;

    try {
      return JSON.parse(cached);
    } catch (error) {
      console.warn(`[Redis] Invalid cached JSON for ${key}: ${error.message}`);
      return null;
    }
  } catch (error) {
    console.warn(`[Redis] Cache read failed: ${error.message}`);
    return null;
  }
};

export const setRedisJSON = async (key, value, ttlSeconds) => {
  if (!isRedisReady()) return;

  try {
    await redisClient.set(key, JSON.stringify(value), 'EX', ttlSeconds);
  } catch (error) {
    console.warn(`[Redis] Cache write failed: ${error.message}`);
  }
};
