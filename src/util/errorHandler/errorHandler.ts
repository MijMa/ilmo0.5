import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';
import supertokensFastify from 'supertokens-node/framework/fastify';
import { AppError } from './errors.js';
import { ilmoittautuminenErrors } from './ilmoittautuminenErrors.js';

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

    if (ilmoittautuminenErrors(error, request, reply)) return;

    //if not hit by the handlers above, continue to general handler
    return superTokensErrorHandler(error, request, reply);
  };
}