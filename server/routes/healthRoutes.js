import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

router.get('/', (req, res) => {
  const readyState = mongoose.connection.readyState;
  const databaseState = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  }[readyState] || 'unknown';
  const databaseConnected = readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'degraded',
    server: { status: 'running' },
    database: { status: databaseState, readyState },
  });
});

export default router;
