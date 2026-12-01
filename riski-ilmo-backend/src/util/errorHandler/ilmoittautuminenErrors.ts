import type { FastifyRequest, FastifyReply, FastifyError } from 'fastify';
import { Prisma } from '../../generated/prisma/client.js';

//Errors that are send to users, to minimize information shared about backend architecture
export const ilmoittautuminenErrors = (
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply
) => {
  if (request.url.startsWith('/ilmoittautuminen/')) {
    request.log.error({ err: error }, 'Ilmoittautuminen route error');

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return reply.status(404).send({ error: 'Resource not found' });
      }
      if (error.code === 'P2034') {
        // Serializable transaction conflict: the client can retry
        return reply.status(409).send({ error: 'Please try again' });
      }
    }
    return reply.status(500).send({
      error: 'SERVER_ERROR_ILMOITTAUTUMINEN',
      message: 'A user route has failed for an unknown reason, please notify an admin to check server logs',
    });
  }
}