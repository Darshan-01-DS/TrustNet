import crypto from 'crypto';
import User from '../models/User.js';
import Company from '../models/Company.js';
import { generateReferralCode } from '../utils/referral.js';

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

export default async function authRoutes(fastify) {

  // POST /api/auth/signup
  fastify.post('/signup', async (request, reply) => {
    const { email, name, password, role, faceHash, referredBy } = request.body || {};

    if (!email || !name || !password || !role) {
      return reply.status(400).send({ error: 'Missing required fields: email, name, password, role' });
    }
    if (!['user', 'company'].includes(role)) {
      return reply.status(400).send({ error: 'Role must be "user" or "company"' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return reply.status(409).send({ error: 'Email already registered' });

    if (faceHash) {
      const existingFace = await User.findOne({ faceHash });
      if (existingFace) return reply.status(409).send({ error: 'Face already registered to another account' });
    }

    const user = await User.create({
      email: email.toLowerCase(),
      name,
      password: hashPassword(password),
      role,
      faceHash: faceHash || null,
      referralCode: generateReferralCode(role === 'company' ? 'CO' : 'US'),
      referredBy: referredBy || null,
    });

    if (role === 'company') {
      await Company.create({
        ownerId: user._id,
        name: name,
        ownerName: name,
        referralCode: generateReferralCode('BIZ'),
      });
    }

    const token = fastify.jwt.sign({ id: user._id, email: user.email, role: user.role, name: user.name });
    return reply.status(201).send({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
  });

  // POST /api/auth/login
  fastify.post('/login', async (request, reply) => {
    const { email, password, faceHash } = request.body || {};

    if (!email || !password) return reply.status(400).send({ error: 'Email and password required' });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return reply.status(401).send({ error: 'Invalid credentials' });
    if (user.password !== hashPassword(password)) return reply.status(401).send({ error: 'Invalid credentials' });

    if (faceHash && !user.faceHash) {
      user.faceHash = faceHash;
      await user.save();
    }

    const token = fastify.jwt.sign({ id: user._id, email: user.email, role: user.role, name: user.name });
    return reply.send({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
  });

  // GET /api/auth/me
  fastify.get('/me', {
    preHandler: async (request, reply) => { await fastify.authenticate(request, reply); },
  }, async (request) => {
    const user = await User.findById(request.user.id).select('-password');
    if (!user) return { error: 'User not found' };
    return { user };
  });
}
