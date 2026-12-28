import express from 'express';
import { RedisStore } from 'rate-limit-redis';
import { signup, signin, me, googleAuth, uploadResume, getResume } from '../controllers/authController.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';
import { createAuthRateLimiter } from '../middleware/authRateLimiter.js';
import { isRedisReady, redisClient } from '../config/redis.js';
import upload from '../middleware/upload.js';

const router = express.Router();
const memoryAuthLimiter = createAuthRateLimiter();
let redisAuthLimiter;

const getRedisAuthLimiter = () => {
  if (!isRedisReady()) return null;
  if (!redisAuthLimiter && redisClient) {
    redisAuthLimiter = createAuthRateLimiter({
      store: new RedisStore({
        prefix: 'skillverse:auth:',
        sendCommand: (command, ...args) => redisClient.call(command, ...args),
      }),
    });
  }
  return redisAuthLimiter;
};

const authLimiter = (req, res, next) => {
  const limiter = getRedisAuthLimiter();
  if (!limiter) return memoryAuthLimiter(req, res, next);

  return limiter(req, res, (error) => {
    if (!error) return next();
    console.warn(`[Redis] Auth rate-limit store failed; using in-memory rate limiting: ${error.message}`);
    return memoryAuthLimiter(req, res, next);
  });
};

// Public
router.post('/signup', authLimiter, signup);
router.post('/signin', authLimiter, signin);
router.post('/google', authLimiter, googleAuth);

// Authenticated
router.get('/me', requireAuth, me);
router.post('/upload-resume', requireAuth, upload.single('resume'), uploadResume);
router.get('/resume', requireAuth, getResume);

// Example protected route for admins only
router.get('/admin-only', requireAuth, requireRole('admin'), (req, res) => {
  res.json({ message: 'Welcome admin!', user: req.user });
});

export default router;
