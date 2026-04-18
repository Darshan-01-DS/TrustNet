import { config } from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Load .env from repo root (parent of /server)
config({ path: path.join(__dirname, '..', '.env') });

import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import { connectDB } from './config/db.js';
import authPlugin from './plugins/auth.js';
import authRoutes from './routes/auth.js';
import companyRoutes from './routes/companies.js';
import eventRoutes from './routes/events.js';
import jobRoutes from './routes/jobs.js';
import postRoutes from './routes/posts.js';

const fastify = Fastify({ logger: true });

async function start() {
  // Register plugins
  await fastify.register(cors, {
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
  });

  await fastify.register(jwt, {
    secret: process.env.JWT_SECRET || 'devkraft-default-secret',
  });

  // Auth decorators
  await fastify.register(authPlugin);

  // API routes
  await fastify.register(authRoutes, { prefix: '/api/auth' });
  await fastify.register(companyRoutes, { prefix: '/api/companies' });
  await fastify.register(eventRoutes, { prefix: '/api/events' });
  await fastify.register(jobRoutes, { prefix: '/api/jobs' });
  await fastify.register(postRoutes, { prefix: '/api/posts' });

  // Health check
  fastify.get('/api/health', async () => ({
    status: 'ok',
    timestamp: new Date().toISOString(),
    db: (await import('mongoose')).default.connection.readyState === 1 ? 'connected' : 'disconnected',
  }));

  // Connect to MongoDB
  await connectDB();

  // Start server
  const port = parseInt(process.env.PORT || '3001');
  await fastify.listen({ port, host: '0.0.0.0' });
  console.log(`\n🚀 DevKraft API running at http://localhost:${port}`);
  console.log(`📡 Health check: http://localhost:${port}/api/health\n`);
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
