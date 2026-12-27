import type { FastifyRequest } from "fastify";
import { verifySession as supertokensVerifySession } from "supertokens-node/recipe/session/framework/fastify";

// SuperTokens' session check, with the request typed as a normal Fastify request.
// TypeScript can't work the type out by itself when the check is given to a route as a preHandler.
export const verifySession = (options?: Parameters<typeof supertokensVerifySession>[0]) =>
  supertokensVerifySession<FastifyRequest>(options);
