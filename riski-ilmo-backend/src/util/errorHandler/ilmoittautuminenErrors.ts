import type { FastifyRequest, FastifyReply, FastifyError } from 'fastify';
import { Prisma } from '../../generated/prisma/client.js';

// Routes the public sign-up page uses; their errors are shown to users
const PUBLIC_ROUTES = [
  '/ilmoittautuminen/form/:id',
  '/form/:id/signup',
  '/form/:id/participants/names',
  '/form/:id/participants/count',
];

//Errors that are send to users, to minimize information shared about backend architecture
export const ilmoittautuminenErrors = (
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply
) => {
  // Matches the route pattern, not the raw URL, so ids and query strings don't matter
  if (PUBLIC_ROUTES.includes(request.routeOptions.url ?? '')) {
    request.log.error({ err: error }, 'Ilmoittautuminen route error');

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return reply.status(404).send({ error: 'Resource not found' });
      }
      if (error.code === 'P2034') {
        // Serializable transaction conflict: the client can retry
        return reply.status(409).send({ error: 'Yritä uudelleen' });
      }
    }
    // Fastify's own client errors (e.g. malformed JSON, too large body) keep their 4xx status
    if (error.statusCode && error.statusCode < 500) {
      return reply.status(error.statusCode).send({ error: error.message });
    }
    return reply.status(500).send({
      error: 'SERVER_ERROR_ILMOITTAUTUMINEN',
      message: 'A user route has failed for an unknown reason, please notify an admin to check server logs',
    });
  }
}