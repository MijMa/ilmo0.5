import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';
import { Prisma } from '../generated/prisma/client.js';
import supertokensFastify from 'supertokens-node/framework/fastify';
import { AppError } from './errors.js';

export function errorHandler() {
  //Fastify default error handler+supertokens
  const superTokensErrorHandler = supertokensFastify.errorHandler();

  return (error: FastifyError, request: FastifyRequest, reply: FastifyReply) => {
    if (error instanceof AppError) {
      return reply.status(error.statusCode).send({
        error: error.message,
        details: error.details,
      });
    }

    if (error instanceof ZodError) {
      return reply.status(400).send({
        error: 'Invalid request data',
        details: error.issues,
      });
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return reply.status(404).send({ error: 'Resource not found' });
      }
      if (error.code === 'P2034') {
        // Serializable transaction conflict: the client can retry
        return reply.status(409).send({ error: 'Please try again' });
      }
    }

    //if not hit by the handler above first, continue to general handler
    return superTokensErrorHandler(error, request, reply);
  };
}