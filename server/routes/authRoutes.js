import express from 'express';
import { signup, signin, me, googleAuth, uploadResume, getResume } from '../controllers/authController.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';
import { createAuthRateLimiter } from '../middleware/authRateLimiter.js';
import upload from '../middleware/upload.js';

const router = express.Router();
const authLimiter = createAuthRateLimiter();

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
