import { rateLimit } from 'express-rate-limit';

export const createAuthRateLimiter = ({ store, passOnStoreError = false } = {}) => rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many authentication attempts. Please try again later.' },
  ...(store ? { store } : {}),
  passOnStoreError,
});
