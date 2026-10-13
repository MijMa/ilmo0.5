import { FastifyInstance } from "fastify";
import { getFormsParticipantCount } from "./participant.service.js";
import { IncomingMessage, ServerResponse } from "http";

export const streamClients: Set<ServerResponse<IncomingMessage>> = new Set();
export const participantStreamRoutes = async (fastify: FastifyInstance) => {  

  //Subscribe a user to a participant count stream
  fastify.get('/participantcountstream/:id', async (request, reply) => {
    const MAX_CONNECTIONS = process.env.VITE_MAX_STREAM_CONNECTIONS ?? 200;
    if (streamClients.size >= +MAX_CONNECTIONS) {
      reply.code(429).send('Too many connections');
      return;
    }
    const { id } = request.params as { id: string };

    reply.raw.setHeader('Access-Control-Allow-Origin', process.env.ENVIRONMENT === "development"
      ? "http://localhost:5173"
      : process.env.WEBSITE_URL!);
    reply.raw.setHeader('Access-Control-Allow-Credentials', 'true');
    reply.raw.setHeader('Access-Control-Allow-Headers', 'Content-Type, Cache-Control, Connection');
    reply.raw.setHeader('Content-Type', 'text/event-stream');
    reply.raw.setHeader('Cache-Control', 'no-cache');
    reply.raw.setHeader('Connection', 'keep-alive');
    // reply.raw.flushHeaders();

    streamClients.add(reply.raw);

    const count = await getFormsParticipantCount(id);
    // reply.raw.write(JSON.stringify(count))
    reply.raw.write(`data: ${JSON.stringify(count)}\n\n`); //Every message must end with 2 newlines

    request.raw.on("close", () => {
      streamClients.delete(reply.raw);
      reply.raw.end();
    })
  })

  fastify.options('/participantcountstream/:id', (request, reply) => {
    reply.header('Access-Control-Allow-Origin', process.env.ENVIRONMENT === "development"
      ? "http://localhost:5173"
      : process.env.WEBSITE_DOMAIN);
    reply.header('Access-Control-Allow-Credentials', 'true');
    reply.header('Access-Control-Allow-Headers', 'Content-Type, Cache-Control, Connection');
    reply.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
    reply.send();
  });

}