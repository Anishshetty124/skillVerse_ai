import { randomBytes } from 'node:crypto';

const configuredSecret = process.env.JWT_SECRET?.trim();

if (!configuredSecret && process.env.NODE_ENV === 'production') {
  throw new Error('JWT_SECRET must be configured in production.');
}

if (!configuredSecret) {
  console.warn('JWT_SECRET is unset; using a temporary development-only signing key.');
}

export const JWT_SECRET = configuredSecret || randomBytes(32).toString('hex');
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
