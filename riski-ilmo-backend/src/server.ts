import Fastify, { FastifyInstance } from 'fastify';
import { prisma } from "./lib/initprisma.js"
import fastifyCors from '@fastify/cors';
import { InitSupertokens } from './auth/InitSupertokens.js';
import SuperTokens from 'supertokens-node';
import supertokensFastify from "supertokens-node/framework/fastify";
import { errorHandler } from "./util/errorHandler/errorHandler.js";
import dotenv from 'dotenv';
import { ensureAdminUserExists } from './auth/ensureAdminUserExists.js';
import { registerRoutes } from './routes/registerRoutes.js';
import { verifyMail } from './email/transporters.js';
import { allowedOrigin } from './util/corsOrigins.js';
import { seedDatabase } from './seed/seedDatabase.js';

dotenv.config();
InitSupertokens();

const fastify: FastifyInstance = Fastify({
  logger: true
})

await fastify.register(fastifyCors, {
  origin: allowedOrigin(),
  methods: ['GET', 'POST', 'PUT', 'HEAD', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ["content-type", ...SuperTokens.getAllCORSHeaders()],
  credentials: true, // Allow all cookies
});
await fastify.register(supertokensFastify.plugin); // Registering supertokens
fastify.setErrorHandler(errorHandler());

// Register Prisma if you're using it as a plugin
fastify.decorate('prisma', prisma); //or use fastify-plugin

// Registering routes
await registerRoutes(fastify);

if (!process.env.VITEST) { //If not testing, start the server, env flag auto-set by vitest
  await fastify.listen({ port: Number(process.env.PORT ?? 3000), host: "0.0.0.0"}, async (err, address) => {
    if (err) { //server error check for fastify, different from route error handler
      fastify.log.error(err);
      process.exit(1);
    }
    console.log("Server running on" + process.env.PORT);
    //Check if mail is enabled and workink, pass in the fastify logger, fastify logger not in unified use
    verifyMail(fastify.log);
    const adminId = await ensureAdminUserExists();
    try { //A failed seed is logged and the server keeps running
      await seedDatabase(process.env.SEED_MODE, adminId);
    } catch (seedError) {
      fastify.log.error(seedError, "Seeding the database failed");
    }
  });
}