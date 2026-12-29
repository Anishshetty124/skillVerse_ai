import express from 'express';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import mongoose from 'mongoose';
import healthRoutes from '../routes/healthRoutes.js';

const app = express();
app.use('/api/health', healthRoutes);

let previousReadyState;

beforeEach(() => {
  previousReadyState = mongoose.connection.readyState;
  mongoose.connection.readyState = 1;
});

afterEach(() => {
  mongoose.connection.readyState = previousReadyState;
});

describe('GET /api/health', () => {
  it('returns HTTP 200 when the database is connected', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      status: 'ok',
      server: { status: 'running' },
      database: { status: 'connected', readyState: 1 },
    });
  });
});
