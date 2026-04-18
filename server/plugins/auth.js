export default async function authPlugin(fastify) {
  // These decorators are called inside route handlers, not at registration time
  fastify.decorate('authenticate', async function (request, reply) {
    try {
      await request.jwtVerify();
    } catch (err) {
      reply.status(401).send({ error: 'Unauthorized', message: 'Invalid or missing token' });
    }
  });

  fastify.decorate('authorizeCompany', async function (request, reply) {
    try {
      await request.jwtVerify();
      if (request.user.role !== 'company') {
        reply.status(403).send({ error: 'Forbidden', message: 'Company access required' });
      }
    } catch (err) {
      reply.status(401).send({ error: 'Unauthorized', message: 'Invalid or missing token' });
    }
  });
}

